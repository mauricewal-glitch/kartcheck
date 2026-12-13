const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto('https://reserveren.vanderende.com/heat-results', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  const out = [];
  // Start bij i = 1 (gisteren) t/m 7 dagen terug, zodat vandaag wordt overgeslagen
  for (let i = 1; i <= 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dag = String(d.getDate());
    const datumStr = d.toLocaleDateString('nl-NL', { day: '2-digit', month: '2-digit', year: 'numeric' });

    // Zoek de cel in de huidige maand en vuur mousedown + mouseup + click af voor Syncfusion Blazor
    const clicked = await page.evaluate((dagNum) => {
      const cells = [...document.querySelectorAll('.e-calendar td:not(.e-other-month), [role="gridcell"]:not(.e-other-month)')];
      const el = cells.find(e => e.innerText.trim() === dagNum);
      if (!el) return false;
      const target = el.querySelector('span') || el;
      ['mousedown', 'mouseup', 'click'].forEach(type => {
        target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, view: window }));
      });
      return true;
    }, dag);

    if (!clicked) continue;
    await page.waitForTimeout(2000);

    const heatLabels = await page.evaluate(() => {
      return [...document.querySelectorAll('a,button,tr,div,span')]
        .map(e => e.innerText.trim())
        .filter(t => /^\d{2}:\d{2}\s*-\s*Heat\s*\d+/i.test(t));
    });

    for (const label of [...new Set(heatLabels)]) {
      await page.evaluate((lbl) => {
        const el = [...document.querySelectorAll('a,button,tr,div,span')].find(e => e.innerText.trim() === lbl);
        if (el) {
          ['mousedown', 'mouseup', 'click'].forEach(type => {
            el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, view: window }));
          });
        }
      }, label);
      await page.waitForTimeout(1800);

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
  console.log('Opgeslagen heats (zonder vandaag):', out.length);
})();
