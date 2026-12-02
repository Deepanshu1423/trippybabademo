import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const directory = 'artifacts/previews/customized-tours';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const results = [];
try {
  for (const [width, theme] of [[1440, 'light'], [1440, 'dark'], [1024, 'light'], [768, 'light'], [390, 'light'], [320, 'dark']]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(theme => { localStorage.setItem('trippybaba-welcome-seen', 'true'); localStorage.setItem('trippybaba-theme', theme); }, theme);
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
    const section = page.getByRole('region', { name: 'Customized Tours', exact: true });
    for (const [tab, region] of [['International', 'international'], ['Within India', 'domestic']]) {
      await section.getByRole('tab', { name: tab, exact: true }).click();
      await section.scrollIntoViewIfNeeded();
      await section.locator('img').evaluateAll(images => Promise.all(images.map(img => { img.loading = 'eager'; return img.decode(); })));
      await page.evaluate(() => document.fonts.ready);
      await section.screenshot({ path: `${directory}/${theme}-${width}-${region}.png` });
      const metrics = await section.evaluate(el => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        cards: [...el.querySelectorAll('.home-destination-card')].map(card => { const image = card.querySelector('.custom-destination'); const title = card.querySelector('h3'); return { title: title.innerText, width: image.clientWidth, height: image.clientHeight, titleOverflow: title.scrollWidth > title.clientWidth, count: card.querySelector('.custom-destination-count').textContent }; }),
        broken: [...el.querySelectorAll('img')].filter(img => !img.naturalWidth).length,
      }));
      if (metrics.overflow || metrics.broken || errors.length || metrics.cards.some(card => card.titleOverflow)) throw new Error(JSON.stringify({ width, region, ...metrics, errors }));
      await section.getByRole('button', { name: 'Show customized destinations page 2', exact: true }).click();
      await expect(section.getByRole('button', { name: 'Show customized destinations page 2', exact: true })).toHaveAttribute('aria-pressed', 'true');
      await section.getByRole('button', { name: 'Show customized destinations page 1', exact: true }).click();
      results.push({ width, theme, region, ...metrics, errors });
      console.log(JSON.stringify({ width, theme, region, overflow: metrics.overflow, broken: metrics.broken, errors }));
    }
    await page.close();
  }
  await writeFile(`${directory}/metrics.json`, JSON.stringify(results, null, 2));
} finally { await browser.close(); }
