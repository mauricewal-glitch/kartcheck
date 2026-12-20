const { chromium } = require('playwright');
const fs = require('fs');

const MAX_DAYS_RETENTION = 14; // Maximaal 2 weken bewaren
const BASE_URL = 'https://reserveren.vanderende.com/heat-results';

const MAANDEN = {
  januari: '01',
  februari: '02',
  maart: '03',
  april: '04',
  mei: '05',
  juni: '06',
  juli: '07',
  augustus: '08',
  september: '09',
  oktober: '10',
  november: '11',
  december: '12'
};

function formatNlDate(dateObj) {
  const dd = String(dateObj.getDate()).padStart(2, '0');
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const yyyy = dateObj.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

function parseNlDate(dateStr) {
  const m = String(dateStr || '').match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (!m) return null;
  return new Date(parseInt(m[3], 10), parseInt(m[2], 10) - 1, parseInt(m[1], 10));
}

function isWithinRetentionWindow(dateStr, maxDays = MAX_DAYS_RETENTION) {
  const d = parseNlDate(dateStr);
  if (!d) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.floor((today - d) / (1000 * 60 * 60 * 24));
  return diffDays >= 0 && diffDays < maxDays;
}

function loadExistingHeats(filePath) {
  const existingBlocks = [];
  const existingKeys = new Set();

  if (!fs.existsSync(filePath)) {
    return { existingBlocks, existingKeys };
  }

  const raw = fs.readFileSync(filePath, 'utf8').trim();
  if (!raw) {
    return { existingBlocks, existingKeys };
  }

  const blocks = raw.split(/\n---+\n/);
  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    const lines = trimmed.split(/\r?\n/);
    const firstLine = (lines[0] || '').trim();
    const dateMatch = firstLine.match(/^(\d{2}-\d{2}-\d{4})/);

    if (dateMatch && !isWithinRetentionWindow(dateMatch[1])) {
      continue;
    }

    existingBlocks.push(trimmed);

    const urlLine = lines.find(l => /^URL:\s*\S+/i.test(l.trim()));
    const url = urlLine ? urlLine.replace(/^URL:\s*/i, '').trim() : '';

    if (firstLine) {
      existingKeys.add(firstLine);
      if (url) {
        existingKeys.add(`${firstLine}|${url}`);
      }
    }
  }

  return { existingBlocks, existingKeys };
}

function extractPageDate(bodyText, fallbackDateObj) {
  const nlMatch = bodyText.match(
    /\b(?:maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)\s+(\d{1,2})\s+(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\b/i
  );

  if (nlMatch) {
    const dag = String(parseInt(nlMatch[1], 10)).padStart(2, '0');
    const maand = MAANDEN[nlMatch[2].toLowerCase()];
    let jaar = fallbackDateObj.getFullYear();

    const now = new Date();
    if (parseInt(maand, 10) > now.getMonth() + 2) {
      jaar = now.getFullYear() - 1;
    }

    return `${dag}-${maand}-${jaar}`;
  }

  return formatNlDate(fallbackDateObj);
}

function normalizeHeatLabel(raw) {
  const cleaned = String(raw || '').replace(/\s+/g, ' ').trim();
  const m = cleaned.match(/^(\d{1,2}:\d{2})\s*-\s*(Heat\s+.+)$/i);
  if (!m) return null;
  const [hh, mm] = m[1].split(':');
  const timeNorm = `${String(parseInt(hh, 10)).padStart(2, '0')}:${mm}`;
  const titleNorm = m[2].replace(/\s+/g, ' ').trim();
  const label = `${timeNorm} - ${titleNorm}`;
  if (label.length > 90) return null;
  return label;
}

(async () => {
  const { existingBlocks, existingKeys } = loadExistingHeats('heats.txt');
  const out = [...existingBlocks];
  const seenBlocks = new Set(existingKeys);
  const seenHeatUrls = new Set();
  let newlyAddedCount = 0;

  console.log(`Bestaande heats binnen 2 weken geladen: ${existingBlocks.length}`);

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);

  async function openDay(targetDate) {
    const now = new Date();
    const dag = String(targetDate.getDate());
    const neededMonthOffset =
      (now.getFullYear() - targetDate.getFullYear()) * 12 +
      (now.getMonth() - targetDate.getMonth());

    let currentMonthOffset = 0;

    while (currentMonthOffset < neededMonthOffset) {
      const prevBtn = page.locator('.e-calendar .e-prev, button[aria-label*="Previous"], button[title*="Previous"], button[aria-label*="Vorige"], button[title*="Vorige"]').first();
      if (await prevBtn.isVisible().catch(() => false)) {
        await prevBtn.click();
        await page.waitForTimeout(600);
        currentMonthOffset++;
      } else {
        break;
      }
    }

    const cells = page.locator('td, [role="gridcell"]');
    const count = await cells.count();

    for (let idx = 0; idx < count; idx++) {
      const cell = cells.nth(idx);
      const cls = (await cell.getAttribute('class').catch(() => '')) || '';
      if (cls.includes('e-other-month') || cls.includes('other-month')) continue;

      const txt = ((await cell.innerText().catch(() => '')) || '').trim();
      if (new RegExp(`(^|\\s)${dag}(\\s|$)`).test(txt) && await cell.isVisible().catch(() => false)) {
        await cell.click({ force: true });
        await page.waitForTimeout(1200);
        return true;
      }
    }

    return false;
  }

  async function returnToDayList(targetDate, forceReloadList = false) {
    const terug = page.locator('a, button').filter({ hasText: /^Ga terug$/i }).first();
    if (await terug.isVisible({ timeout: 1200 }).catch(() => false)) {
      await terug.click({ timeout: 2500 }).catch(() => {});
      await page.waitForTimeout(800);
    }

    if (forceReloadList || page.url().includes('/heat-results/')) {
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(1500);
      await openDay(targetDate);
    }
  }

  for (let i = 0; i < MAX_DAYS_RETENTION; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const loopDatumStr = formatNlDate(d);
    const isPastDay = i > 0;

    await returnToDayList(d, page.url().includes('/heat-results/'));
    if (!(await openDay(d))) {
      console.warn(`Dag ${loopDatumStr} niet zichtbaar in kalender.`);
      continue;
    }

    const heatItems = await page.evaluate(() => {
      const norm = s => (s || '').replace(/\s+/g, ' ').trim();
      const results = [];
      const els = [...document.querySelectorAll('a, button, [role="button"], tr, div, span')];

      for (const el of els) {
        const txt = norm(el.innerText || el.textContent);
        if (!txt || txt.length > 120) continue;
        if (!/^(\d{1,2}:\d{2})\s*-\s*(Heat\s+.+)$/i.test(txt)) continue;

        const link = el.tagName === 'A' ? el : el.querySelector('a[href]');
        const href = link ? link.getAttribute('href') || '' : (el.getAttribute('href') || '');
        results.push({ text: txt, href });
      }
      return results;
    });

    const uniqueMap = new Map();
    for (const item of heatItems) {
      const label = normalizeHeatLabel(item.text);
      if (!label) continue;
      if (!uniqueMap.has(label) || (!uniqueMap.get(label).href && item.href)) {
        uniqueMap.set(label, { label, href: item.href });
      }
    }

    const uniqueItems = [...uniqueMap.values()];
    const missingItems = uniqueItems.filter(item => !seenBlocks.has(`${loopDatumStr} | ${item.label}`));

    console.log(`${loopDatumStr}: ${uniqueItems.length} heats gevonden, ${missingItems.length} nieuw`);

    for (const item of missingItems) {
      const { label } = item;
      const match = label.match(/^(\d{2}:\d{2})\s*-\s*(.+)$/);
      const timePadded = match ? match[1] : '';
      const timeShort = timePadded ? `${parseInt(timePadded.split(':')[0], 10)}:${timePadded.split(':')[1]}` : '';
      const title = match ? match[2] : label;

      if (page.url().includes('/heat-results/')) {
        await returnToDayList(d, true);
      }

      const clickResult = await page.evaluate(({ timePadded, timeShort, title }) => {
        const norm = s => (s || '').replace(/\s+/g, ' ').trim().toLowerCase();
        const targetTitle = norm(title);

        const candidates = [...document.querySelectorAll('a, button, [role="button"]')].filter(el => {
          const txt = norm(el.innerText || el.textContent);
          if (!txt || txt.length > 140) return false;
          const hasTime = (timePadded && txt.includes(timePadded)) || (timeShort && txt.includes(timeShort));
          return hasTime && txt.includes(targetTitle);
        });

        // Kies het kleinste (meest specifieke) element dat matcht
        candidates.sort((a, b) => (a.innerText || '').length - (b.innerText || '').length);
        const best = candidates[0];
        if (!best) return { clicked: false, href: '' };

        const href = best.tagName === 'A'
          ? (best.getAttribute('href') || '')
          : (best.querySelector('a[href]')?.getAttribute('href') || '');

        best.scrollIntoView({ block: 'center', inline: 'nearest' });
        best.click();
        return { clicked: true, href };
      }, { timePadded, timeShort, title });

      if (!clickResult.clicked) {
        console.warn(`Kon element voor ${loopDatumStr} | ${label} niet vinden.`);
        continue;
      }

      const urlBefore = page.url();
      await page.waitForFunction(
        prev => window.location.href !== prev && window.location.pathname.includes('/heat-results/'),
        urlBefore,
        { timeout: 3500 }
      ).catch(() => {});
      await page.waitForTimeout(600);

      const currentUrl = page.url();
      if (currentUrl === urlBefore || seenHeatUrls.has(currentUrl)) {
        console.warn(`Overgeslagen ${loopDatumStr} | ${label}: geen unieke heat-URL (${currentUrl}).`);
        await returnToDayList(d, isPastDay);
        continue;
      }

      seenHeatUrls.add(currentUrl);

      const bodyText = await page.evaluate(() => {
        const txt = document.body.innerText || '';
        const idx = txt.search(/\bPOS\b/i);
        if (idx === -1) return '';
        const start = Math.max(0, txt.lastIndexOf('\n', idx - 200));
        return txt.slice(start).trim();
      });

      if (bodyText && /\bPOS\b/i.test(bodyText)) {
        const echteDatumStr = extractPageDate(bodyText, d);
        const headerKey = `${echteDatumStr} | ${label}`;
        const fullKey = `${headerKey}|${currentUrl}`;

        if (isWithinRetentionWindow(echteDatumStr) && !seenBlocks.has(headerKey) && !seenBlocks.has(fullKey)) {
          seenBlocks.add(headerKey);
          seenBlocks.add(fullKey);
          out.push(`${headerKey}\nURL: ${currentUrl}\n${bodyText}`);
          newlyAddedCount++;
        }
      }

      await returnToDayList(d, isPastDay);
    }
  }

  await browser.close();

  if (out.length > 0) {
    fs.writeFileSync('heats.txt', out.join('\n---\n'), 'utf8');
  }

  console.log(`Nieuw toegevoegd: ${newlyAddedCount} | Totaal unieke heats (max 2 weken): ${out.length}`);
})();
