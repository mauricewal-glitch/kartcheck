const { chromium } = require('playwright');
const fs = require('fs');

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

function extractPageDate(bodyText, fallbackDateObj) {
  // Zoek naar patronen zoals "zondag 13 december" op de heatpagina
  const nlMatch = bodyText.match(
    /\b(?:maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)\s+(\d{1,2})\s+(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\b/i
  );

  if (nlMatch) {
    const dag = String(parseInt(nlMatch[1], 10)).padStart(2, '0');
    const maand = MAANDEN[nlMatch[2].toLowerCase()];
    let jaar = fallbackDateObj.getFullYear();

    // Jaarwisseling opvangen (bijv. scraping in januari voor december)
    const now = new Date();
    if (parseInt(maand, 10) > now.getMonth() + 2) {
      jaar = now.getFullYear() - 1;
    }

    return `${dag}-${maand}-${jaar}`;
  }

  // Fallback naar de lusdatum
  return fallbackDateObj.toLocaleDateString('nl-NL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto('https://reserveren.vanderende.com/heat-results', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);

  const out = [];
  const seenBlocks = new Set();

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

  // i = 0 neemt ook vandaag mee; gebruik i = 1 als je vandaag wilt overslaan
  for (let i = 0; i <= 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const loopDatumStr = d.toLocaleDateString('nl-NL', { day: '2-digit', month: '2-digit', year: 'numeric' });

    const terugStart = page.locator('text=Ga terug').first();
    if (await terugStart.isVisible().catch(() => false)) {
      await terugStart.click();
      await page.waitForTimeout(800);
    }

    if (!(await openDay(d))) {
      console.warn(`Dag ${loopDatumStr} niet zichtbaar in kalender.`);
      continue;
    }

    const rawLabels = await page.evaluate(() => {
      return [...document.querySelectorAll('a,button,tr,div,span')]
        .map(e => e.innerText.replace(/\s+/g, ' ').trim())
        .filter(t => /^\d{2}:\d{2}\s*-\s*Heat\s*\d+$/i.test(t));
    });

    const uniqueLabels = [...new Set(rawLabels)];
    console.log(`${loopDatumStr}: ${uniqueLabels.length} heats gevonden`, uniqueLabels);

    for (const label of uniqueLabels) {
      const heatNumMatch = label.match(/Heat\s*(\d+)/i);
      const expectedHeat = heatNumMatch ? heatNumMatch[1] : '';

      let matchingEls = page.locator('a,button,tr,div,span').filter({ hasText: label });
      if ((await matchingEls.count().catch(() => 0)) === 0) {
        const terug = page.locator('text=Ga terug').first();
        if (await terug.isVisible().catch(() => false)) {
          await terug.click();
          await page.waitForTimeout(800);
        }
        await openDay(d);
        matchingEls = page.locator('a,button,tr,div,span').filter({ hasText: label });
      }

      let clicked = false;
      const count = await matchingEls.count();
      for (let idx = count - 1; idx >= 0; idx--) {
        const el = matchingEls.nth(idx);
        try {
          await el.scrollIntoViewIfNeeded({ timeout: 600 });
          await el.click({ force: true, timeout: 1000 });
          clicked = true;
          break;
        } catch (_) {}
      }

      if (!clicked) {
        console.warn(`Kon element voor ${loopDatumStr} | ${label} niet aanklikken.`);
        continue;
      }

      await page.waitForTimeout(900);
      await page.waitForFunction(
        () => window.location.pathname.includes('/heat-results/'),
        { timeout: 2000 }
      ).catch(() => {});

      const currentUrl = page.url();

      const bodyText = await page.evaluate(() => {
        const txt = document.body.innerText;
        const idx = txt.search(/HEAT\s*\d+/i);
        return idx > -1 ? txt.slice(idx) : '';
      });

      if (bodyText && bodyText.includes('POS') && new RegExp(`HEAT\\s*${expectedHeat}\\b`, 'i').test(bodyText)) {
        // Gebruik de echte datum van de heatpagina zelf
        const echteDatumStr = extractPageDate(bodyText, d);
        const key = `${echteDatumStr}|${label}`;

        if (!seenBlocks.has(key)) {
          seenBlocks.add(key);
          out.push(`${echteDatumStr} | ${label}\nURL: ${currentUrl}\n${bodyText}`);
        }
      }

      const terug = page.locator('text=Ga terug').first();
      if (await terug.isVisible().catch(() => false)) {
        await terug.click();
        await page.waitForTimeout(700);
      }
    }
  }

  await browser.close();

  if (out.length > 0) {
    fs.writeFileSync('heats.txt', out.join('\n---\n'), 'utf8');
  }

  console.log('Opgeslagen unieke heats:', out.length);
})();
