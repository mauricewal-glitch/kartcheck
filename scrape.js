const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto('https://reserveren.vanderende.com/heat-results', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  const out = [];
  const seenBlocks = new Set();
  let currentMonthOffset = 0;

  // Loop van gisteren (i=1) t/m 14 dagen terug (zonder vandaag)
  for (let i = 1; i <= 14; i++) {
    const now = new Date();
    const d = new Date();
    d.setDate(now.getDate() - i);

    const dag = String(d.getDate());
    const datumStr = d.toLocaleDateString('nl-NL', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const neededMonthOffset = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());

    // Zorg dat eventueel open heat-scherm gesloten is
    const backBtn = page.locator('text=Ga terug').first();
    if (await backBtn.isVisible().catch(() => false)) {
      await backBtn.click();
      await page.waitForTimeout(1500);
    }

    // Zet de kalender op de juiste maand ten opzichte van vandaag
    while (currentMonthOffset < neededMonthOffset) {
      const prevBtn = page.locator('.e-calendar .e-prev, button[aria-label*="Previous"], button[title*="Previous"]').first();
      if (await prevBtn.isVisible().catch(() => false)) {
        await prevBtn.click();
        await page.waitForTimeout(1200);
        currentMonthOffset++;
      } else {
        break;
      }
    }

    const dayCell = page.locator('.e-calendar td:not(.e-other-month), [role="gridcell"]:not(.e-other-month)')
      .filter({ hasText: new RegExp(`^${dag}$`) }).first();

    if (!(await dayCell.isVisible().catch(() => false))) {
      console.warn(`Dag ${datumStr} niet zichtbaar in kalender.`);
      continue;
    }

    await dayCell.click({ force: true });
    await page.waitForTimeout(2200);

    // Verzamel alle unieke heat-labels van deze dag
    const rawLabels = await page.evaluate(() => {
      return [...document.querySelectorAll('a,button,tr,div,span')]
        .map(e => e.innerText.replace(/\s+/g, ' ').trim())
        .filter(t => /^\d{2}:\d{2}\s*-\s*Heat\s*\d+$/i.test(t));
    });

    const uniqueLabels = [...new Set(rawLabels)];
    console.log(`${datumStr}: ${uniqueLabels.length} heats gevonden`, uniqueLabels);

    for (const label of uniqueLabels) {
      const heatNumMatch = label.match(/Heat\s*(\d+)/i);
      const expectedHeat = heatNumMatch ? heatNumMatch[1] : '';

      // Klik op het zichtbare element met dit exacte heat-label
      const matchingEls = page.locator('a,button,tr,div,span').filter({ hasText: label });
      const count = await matchingEls.count();
      let clicked = false;

      for (let idx = count - 1; idx >= 0; idx--) {
        const el = matchingEls.nth(idx);
        const txt = (await el.innerText().catch(() => '')).replace(/\s+/g, ' ').trim();
        if (txt === label && await el.isVisible().catch(() => false)) {
          await el.scrollIntoViewIfNeeded().catch(() => {});
          await el.click({ force: true });
          clicked = true;
          break;
        }
      }

      if (!clicked) {
        console.warn(`Kon element voor ${datumStr} | ${label} niet aanklikken.`);
        continue;
      }

      await page.waitForTimeout(2200);

      const bodyText = await page.evaluate(() => {
        const txt = document.body.innerText;
        const idx = txt.search(/HEAT\s*\d+/i);
        return idx > -1 ? txt.slice(idx) : '';
      });

      if (bodyText && bodyText.includes('POS') && new RegExp(`HEAT\\s*${expectedHeat}\\b`, 'i').test(bodyText)) {
        const key = `${datumStr}|${label}`;
        if (!seenBlocks.has(key)) {
          seenBlocks.add(key);
          out.push(`${datumStr} | ${label}\n${bodyText}`);
        }
      } else {
        console.warn(`Geen geldige heat-tabel gelezen voor ${datumStr} | ${label}`);
      }

      // Ga terug naar de daglijst voor de volgende heat van dezelfde dag
      const terug = page.locator('text=Ga terug').first();
      if (await terug.isVisible().catch(() => false)) {
        await terug.click();
        await page.waitForTimeout(1600);
      }
    }
  }

  await browser.close();

  if (out.length > 0) {
    fs.writeFileSync('heats.txt', out.join('\n---\n'), 'utf8');
  }

  console.log('Opgeslagen unieke heats (14 dagen, zonder vandaag):', out.length);
})();
