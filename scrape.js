const { chromium } = require('playwright');
    const fs = require('fs');

    (async () => {
      const browser = await chromium.launch({ headless: true });
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
      await page.goto('https://reserveren.vanderende.com/heat-results', { waitUntil: 'networkidle' });
      await page.waitForTimeout(2500);

      const out = [];
      // Loop van gisteren (i=1) t/m 7 dagen terug, zodat vandaag wordt overgeslagen
      for (let i = 1; i <= 7; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dag = String(d.getDate());
        const datumStr = d.toLocaleDateString('nl-NL', { day: '2-digit', month: '2-digit', year: 'numeric' });

        // Zorg dat we op het overzichtsscherm met de kalender staan
        const backBtn = page.locator('text=Ga terug').first();
        if (await backBtn.isVisible().catch(() => false)) {
          await backBtn.click();
          await page.waitForTimeout(1500);
        }

        // Klik met echte muis-coördinaten via Playwright op de juiste dag in de kalender
        const dayCell = page.locator('.e-calendar td:not(.e-other-month), [role="gridcell"]:not(.e-other-month)')
          .filter({ hasText: new RegExp(`^${dag}$`) }).first();

        if (!(await dayCell.isVisible().catch(() => false))) continue;
        await dayCell.click({ force: true });
        await page.waitForTimeout(2000);

        // Verzamel alle heats van die aangeklikte dag
        const heatLabels = await page.evaluate(() => {
          return [...document.querySelectorAll('a,button,tr,div,span')]
            .map(e => e.innerText.replace(/\s+/g, ' ').trim())
            .filter(t => /^\d{2}:\d{2}\s*-\s*Heat\s*\d+$/i.test(t));
        });

        for (const label of [...new Set(heatLabels)]) {
          const heatNumMatch = label.match(/Heat\s*(\d+)/i);
          const expectedHeat = heatNumMatch ? heatNumMatch[1] : '';

          const heatEl = page.locator('a,button,tr,div').filter({ hasText: new RegExp(`Heat\\s*${expectedHeat}\\b`, 'i') }).last();
          if (!(await heatEl.isVisible().catch(() => false))) continue;

          await heatEl.click({ force: true });
          await page.waitForTimeout(2000);

          const bodyText = await page.evaluate(() => {
            const txt = document.body.innerText;
            const idx = txt.search(/HEAT\s*\d+/i);
            return idx > -1 ? txt.slice(idx) : '';
          });

          // Controleer of de uitslag daadwerkelijk bij dit heatnummer hoort
          if (bodyText && bodyText.includes('POS') && new RegExp(`HEAT\\s*${expectedHeat}\\b`, 'i').test(bodyText)) {
            out.push(`${datumStr} | ${label}\n${bodyText}`);
          }

          // Klik op 'Ga terug' zodat de lijst voor de volgende heat/dag weer zichtbaar is
          const terug = page.locator('text=Ga terug').first();
          if (await terug.isVisible().catch(() => false)) {
            await terug.click();
            await page.waitForTimeout(1200);
          }
        }
      }

      fs.writeFileSync('heats.txt', out.join('\n---\n'), 'utf8');
      await browser.close();
      console.log('Opgeslagen unieke heats (zonder vandaag):', out.length);
    })();
