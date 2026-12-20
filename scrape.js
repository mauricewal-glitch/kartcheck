    for (const label of missingLabels) {
      const match = label.match(/^(\d{2}:\d{2})\s*-\s*(.+)$/);
      const timePadded = match ? match[1] : '';
      const timeShort = timePadded ? String(parseInt(timePadded.split(':')[0], 10)) + ':' + timePadded.split(':')[1] : '';
      const title = match ? match[2] : label;

      const tryClickHeat = async () => {
        return await page.evaluate(({ timePadded, timeShort, title }) => {
          const norm = s => (s || '').replace(/\s+/g, ' ').trim().toLowerCase();
          const targetTitle = norm(title);
          const shortTitle = targetTitle.replace(/^heat\s+/, '');

          const clickableSelector = 'a, button, [role="button"], tr, [onclick]';
          const nodes = [...document.querySelectorAll(clickableSelector)];

          const scoreNode = (el) => {
            const txt = norm(el.innerText || el.textContent);
            if (!txt || txt.length > 220) return -1;
            const hasTitle = txt.includes(targetTitle) || (shortTitle && txt.includes(shortTitle));
            if (!hasTitle) return -1;

            let score = 10;
            if (timePadded && txt.includes(timePadded)) score += 5;
            if (timeShort && txt.includes(timeShort)) score += 5;
            if (el.tagName === 'A' || el.tagName === 'BUTTON') score += 4;
            if (el.tagName === 'TR') score += 2;
            return score;
          };

          const ranked = nodes
            .map(el => ({ el, score: scoreNode(el) }))
            .filter(x => x.score > 0)
            .sort((a, b) => b.score - a.score);

          if (ranked.length === 0) return false;
          const best = ranked[0].el;
          best.scrollIntoView({ block: 'center', inline: 'nearest' });
          best.click();
          return true;
        }, { timePadded, timeShort, title });
      };

      let clicked = await tryClickHeat();

      if (!clicked) {
        const terug = page.locator('a, button').filter({ hasText: /^Ga terug$/i }).first();
        if (await terug.isVisible({ timeout: 800 }).catch(() => false)) {
          await terug.click({ timeout: 2500 }).catch(() => {});
          await page.waitForTimeout(800);
        }
        await openDay(d);
        clicked = await tryClickHeat();
      }

      if (!clicked) {
        console.warn(`Kon element voor ${loopDatumStr} | ${label} niet aanklikken.`);
        continue;
      }

      await page.waitForFunction(
        () => window.location.pathname.includes('/heat-results/') || /\bPOS\b/i.test(document.body.innerText || ''),
        { timeout: 4000 }
      ).catch(() => {});
      await page.waitForTimeout(600);

      const currentUrl = page.url();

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

      const terug = page.locator('a, button').filter({ hasText: /^Ga terug$/i }).first();
      if (await terug.isVisible({ timeout: 1200 }).catch(() => false)) {
        await terug.click({ timeout: 2500 }).catch(() => {});
        await page.waitForTimeout(700);
      }
    }
