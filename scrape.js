for (const label of uniqueLabels) {
      const heatNumMatch = label.match(/Heat\s*(\d+)/i);
      const expectedHeat = heatNumMatch ? heatNumMatch[1] : '';

      const matchingEls = page.locator('a,button,tr,div,span').filter({ hasText: label });
      let clicked = false;

      // Geef Blazor tot ~2 seconden om de daglijst na "Ga terug" weer zichtbaar te maken
      for (let attempt = 0; attempt < 4 && !clicked; attempt++) {
        const count = await matchingEls.count();
        for (let idx = count - 1; idx >= 0; idx--) {
          const el = matchingEls.nth(idx);
          if (await el.isVisible().catch(() => false)) {
            await el.scrollIntoViewIfNeeded().catch(() => {});
            await el.click({ force: true });
            clicked = true;
            break;
          }
        }
        if (!clicked) {
          await page.waitForTimeout(500);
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

      const terug = page.locator('text=Ga terug').first();
      if (await terug.isVisible().catch(() => false)) {
        await terug.click();
        await page.waitForTimeout(1600);
      }
    }
