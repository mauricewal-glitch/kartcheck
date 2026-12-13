const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://reserveren.vanderende.com/heat-results', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const out = [];
  for (let i = 0; i < 8; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dag = String(d.getDate());
    const datumStr = d.toLocaleDateString('nl-NL', { day: '2-digit', month: '2-digit', year: 'numeric' });

    const clicked = await page.evaluate((dagNum) => {
      const cells = [...document.querySelectorAll('.e-calendar td:not(.e-other-month), [role="gridcell"]')];
      const el = cells.find(e => e.innerText.trim() === dagNum);
      if (el) { el.click(); return true; }
      return false;
    }, dag);

    if (!clicked) continue;
    await page.waitForTimeout(1500);

    const heatLabels = await page.evaluate(() => {
      return [...document.querySelectorAll('a,button,tr,div')]
        .map(e => e.innerText.trim())
        .filter(t => /^\d{2}:\d{2}\s*-\s*Heat\s*\d+/i.test(t));
    });

    for (const label of [...new Set(heatLabels)]) {
      await page.evaluate((lbl) => {
        const el = [...document.querySelectorAll('a,button,tr,div')].find(e => e.innerText.trim() === lbl);
        if (el) el.click();
      }, label);
      await page.waitForTimeout(1500);

      const bodyText = await page.evaluate(() => {
        const txt = document.body.innerText;
        const idx = txt.search(/HEAT\s*\d+/i);
        return idx > -1 ? txt.slice(idx) : '';
      });

      if (bodyText && bodyText.includes('POS')) {
        out.push(`${datumStr} | ${label}\n${bodyText}`);
      }
    }
  }

  fs.writeFileSync('heats.txt', out.join('\n---\n'), 'utf8');
  await browser.close();
  console.log('Opgeslagen heats:', out.length);
})();
