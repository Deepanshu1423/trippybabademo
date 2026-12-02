import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const folder = 'artifacts/previews/package-posters';
await mkdir(folder, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
console.log('Chrome ready');
const results = [];
try {
  for (const [width, theme] of [[1440, 'light'], [1440, 'dark'], [768, 'light'], [390, 'light'], [320, 'dark']]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    console.log(`Reviewing ${width} ${theme}`);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(theme => { localStorage.setItem('trippybaba-welcome-seen', 'true'); localStorage.setItem('trippybaba-theme', theme); }, theme);
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
    console.log('Homepage ready');
    await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
    for (const name of ['upcoming', 'bestsellers']) {
      const section = page.locator(`.showcase-${name}`);
      await section.scrollIntoViewIfNeeded();
      await section.locator('img').evaluateAll(images => Promise.all(images.map(img => { img.loading = 'eager'; return img.decode(); })));
      await section.screenshot({ path: `${folder}/${theme}-${width}-${name}.png` });
    }
    for (const label of ['Personal travel planning', 'India tour packages', 'International tour packages']) {
      await page.getByRole('button', { name: `Show ${label}`, exact: true }).click();
      await page.locator('.package-campaigns .panorama-art').evaluate(img => img.decode());
      await page.locator('.package-campaigns').screenshot({ path: `${folder}/${theme}-${width}-${label.split(' ')[0].toLowerCase()}.png` });
    }
    const metrics = await page.evaluate(() => ({
      width: innerWidth, overflow: document.documentElement.scrollWidth > innerWidth,
      posterSizes: [...document.querySelectorAll('.poster-editorial')].filter(el => el.getBoundingClientRect().width).map(el => ({ width: Math.round(el.clientWidth), height: Math.round(el.clientHeight) })),
      artwork: [...document.querySelectorAll('.poster-designed img')].map(el => el.getAttribute('alt')),
      broken: [...document.images].filter(img => img.complete && !img.naturalWidth).map(img => img.src),
    }));
    results.push({ ...metrics, theme, errors });
    console.log(JSON.stringify({ width, theme, overflow: metrics.overflow, broken: metrics.broken, errors }));
    await page.close();
  }
  await writeFile(`${folder}/metrics.json`, JSON.stringify(results, null, 2));
} finally { await browser.close(); }
