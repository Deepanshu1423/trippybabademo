import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const directory = 'artifacts/previews/panoramic-posters';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const results = [];
try {
  for (const [width, theme] of [[1440, 'light'], [1440, 'dark'], [768, 'light'], [390, 'light'], [320, 'dark']]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(theme => { localStorage.setItem('trippybaba-welcome-seen', 'true'); localStorage.setItem('trippybaba-theme', theme); }, theme);
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
    for (const collection of ['seasonal', 'packages', 'backpacking', 'treks']) {
      const section = page.locator(`[data-panorama-collection="${collection}"]`);
      const buttons = section.locator('.panorama-pagination button');
      for (const button of await buttons.all()) {
        await button.click();
        await section.locator('img').evaluate(img => img.decode());
        await page.evaluate(() => document.fonts.ready);
        const frame = section.locator('[data-wide-poster]');
        const id = await frame.getAttribute('data-poster-id');
        const metrics = await frame.evaluate(el => {
          const box = el.getBoundingClientRect();
          const copy = el.querySelector('.panorama-copy').getBoundingClientRect();
          const action = el.querySelector('.panorama-action').getBoundingClientRect();
          return { width: box.width, height: box.height, ratio: box.width / box.height, overflow: document.documentElement.scrollWidth > innerWidth, copyClipped: copy.top < box.top - 1 || copy.bottom > box.bottom + 1 || copy.left < box.left - 1 || copy.right > box.right + 1, actionHeight: action.height, broken: !el.querySelector('img').naturalWidth };
        });
        await section.screenshot({ path: `${directory}/${theme}-${width}-${id}.png` });
        if (metrics.overflow || metrics.copyClipped || metrics.broken || Math.abs(metrics.ratio - 3840 / 764) > .01 || errors.length) throw new Error(JSON.stringify({ width, theme, id, ...metrics, errors }));
        results.push({ viewport: width, theme, collection, id, ...metrics, errors });
      }
      await buttons.first().click();
    }
    console.log(JSON.stringify({ viewport: width, theme, checkedSlides: 11, status: 'passed' }));
    await page.close();
  }
  await writeFile(`${directory}/metrics.json`, JSON.stringify(results, null, 2));
} finally { await browser.close(); }
