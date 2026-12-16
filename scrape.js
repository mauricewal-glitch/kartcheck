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

function formatNlDate(dateObj) {
  const dd = String(dateObj.getDate()).padStart(2, '0');
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const yyyy = dateObj.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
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

(async () => {
  const browser = await chromium.launch({ headless: true });
  const out = [];
  const seenBlocks = new Set();
  let currentCalendarMonthOffset = 0;

  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    page.setDefaultTimeout(10000);

    await page.goto('https://reserveren.vanderende.com/heat-results', { waitUntil: 'domcontentloaded' });
    await page.locator('td, [role="gridcell"]').first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});

    async function clickSafeBackIfVisible() {
      const terug = page.locator('a, button').filter({ hasText: /^Ga terug$/i }).first();
      if (await terug.isVisible({ timeout: 800 }).catch(() => false)) {
        await terug.click({ timeout: 2500 }).catch(() => {});
        await page.waitForTimeout(350);
      }
    }

    async function resetCalendarToCurrentMonth() {
      const todayBtn = page.locator(
        '.e-calendar .e-today, button[title*="Today"], button[aria-label*="Today"], button[title*="Vandaag"], button[aria-label*="Vandaag"]'
      ).first();

      if (await todayBtn.isVisible().catch(() => false)) {
        await todayBtn.click().catch(() => {});
        await page.waitForTimeout(300);
        currentCalendarMonthOffset = 0;
        return;
      }

      while (currentCalendarMonthOffset > 0) {
        const nextBtn = page.locator(
          '.e-calendar .e-next, button[aria-label*="Next"], button[title*="Next"], button[aria-label*="Volgende"], button[title*="Volgende"]'
        ).first();
        if (await nextBtn.isVisible().catch(() => false)) {
          await nextBtn.click();
          await page.waitForTimeout(350);
          currentCalendarMonthOffset--;
        } else {
          break;
        }
      }
    }

    async function openDay(targetDate) {
      const now = new Date();
      const dag = String(targetDate.getDate());
      const neededMonthOffset = Math.max(
        0,
        (now.getFullYear() - targetDate.getFullYear()) * 12 +
          (now.getMonth() - targetDate.getMonth())
      );

      if (currentCalendarMonthOffset > neededMonthOffset) {
        await resetCalendarToCurrentMonth();
      }

      while (currentCalendarMonthOffset < neededMonthOffset) {
        const prevBtn = page.locator(
          '.e-calendar .e-prev, button[aria-label*="Previous"], button[title*="Previous"], button[aria-label*="Vorige"], button[title*="Vorige"]'
        ).first();
        if (await prevBtn.isVisible().catch(() => false)) {
          await prevBtn.click();
          await page.waitForTimeout(350);
          currentCalendarMonthOffset++;
        } else {
          break;
        }
      }

      const beforeText = await page.evaluate(() => document.body.innerText);
      const cells = page.locator('td, [role="gridcell"]');
      const count = await cells.count();

      for (let idx = 0; idx < count; idx++) {
        const cell = cells.nth(idx);
        const cls = (await cell.getAttribute('class').catch(() => '')) || '';
        if (cls.includes('e-other-month') || cls.includes('other-month') || cls.includes('e-disabled')) continue;

        const txt = ((await cell.innerText().catch(() => '')) || '').trim();
        if (new RegExp(`^${dag}$`).test(txt) && await cell.isVisible().catch(() => false)) {
          await cell.click({ force: true });
          await page.waitForFunction(
            (prevTxt) => {
              const curr = document.body.innerText;
              return curr !== prevTxt || /\d{2}:\d{2}\s*-\s*Heat\s*\d+/i.test(curr) || curr.includes('POS');
            },
            beforeText,
            { timeout: 3000 }
          ).catch(() => {});
          await page.waitForTimeout(250);
          return true;
        }
      }

      return false;
    }

    for (let i = 0; i <= 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const loopDatumStr = formatNlDate(d);

      await clickSafeBackIfVisible();
      if (!(await page.locator('td, [role="gridcell"]').first().isVisible({ timeout: 1500 }).catch(() => false))) {
        await page.goto('https://reserveren.vanderende.com/heat-results', { waitUntil: 'domcontentloaded' }).catch(() => {});
        await page.locator('td, [role="gridcell"]').first().waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
        currentCalendarMonthOffset = 0;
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
          await clickSafeBackIfVisible();
          await openDay(d);
          matchingEls = page.locator('a,button,tr,div,span').filter({ hasText: label });
        }

        let clicked = false;
        const count = await matchingEls.count();
        for (let idx = count - 1; idx >= 0; idx--) {
          const el = matchingEls.nth(idx);
          try {
            await el.scrollIntoViewIfNeeded({ timeout: 800 });
            await el.click({ force: true, timeout: 1200 });
            clicked = true;
            break;
          } catch (_) {}
        }

        if (!clicked) {
          console.warn(`Kon element voor ${loopDatumStr} | ${label} niet aanklikken.`);
          continue;
        }

        await page.waitForFunction(
          (heatNr) => {
            const txt = document.body.innerText;
            return txt.includes('POS') && (!heatNr || new RegExp(`HEAT\\s*${heatNr}\\b`, 'i').test(txt));
          },
          expectedHeat,
          { timeout: 3500 }
        ).catch(() => {});

        const currentUrl = page.url();

        const bodyText = await page.evaluate(() => {
          const txt = document.body.innerText;
          const idx = txt.search(/HEAT\s*\d+/i);
          return idx > -1 ? txt.slice(idx) : '';
        });

        if (bodyText && bodyText.includes('POS') && new RegExp(`HEAT\\s*${expectedHeat}\\b`, 'i').test(bodyText)) {
          const echteDatumStr = extractPageDate(bodyText, d);
          const key = `${echteDatumStr}|${label}|${currentUrl}`;

          if (!seenBlocks.has(key)) {
            seenBlocks.add(key);
            out.push(`${echteDatumStr} | ${label}\nURL: ${currentUrl}\n${bodyText}`);
          }
        } else {
          console.warn(`Geen geldige heatdata voor ${loopDatumStr} | ${label}`);
        }

        await clickSafeBackIfVisible();
      }
    }

    if (out.length > 0) {
      fs.writeFileSync('heats.txt', out.join('\n---\n'), 'utf8');
    } else {
      console.warn('Geen heats verzameld; heats.txt niet overschreven.');
    }

    console.log('Opgeslagen unieke heats:', out.length);
  } finally {
    await browser.close();
  }
})();
