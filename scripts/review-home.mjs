import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const stage = process.argv[2] || 'after';
const directory = `artifacts/previews/home-refinement/${stage}`;
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const [width, theme] of (stage === 'before' ? [[1440, 'light']] : process.argv[3] === 'quick' ? [[1440, 'light'], [390, 'light']] : [[1440, 'light'], [1440, 'dark'], [768, 'light'], [390, 'light'], [320, 'dark']])) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(theme => {
      localStorage.setItem('trippybaba-welcome-seen', 'true');
      localStorage.setItem('trippybaba-theme', theme);
    }, theme);
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (let y = 0; y < document.body.scrollHeight; y += 800) {
        window.scrollTo(0, y);
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      }
      window.scrollTo(0, 0);
    });
    await page.screenshot({ path: `${directory}/${theme}-${width}-full.png`, fullPage: true });
    await page.screenshot({ path: `${directory}/${theme}-${width}-hero.png` });
    await page.locator('.showcase-upcoming').screenshot({ path: `${directory}/${theme}-${width}-trips.png` });
    if (width === 1440 || width === 390) {
      for (const [name, selector] of [['why', '.home-why'], ['postcards', '.home-postcards'], ['journal', '.home-journal'], ['letter', '.home-letter'], ['custom', '.custom-collection'], ['winter', '.campaign-wrap'], ['package-campaigns', '.package-campaigns'], ['trek-campaign', '.home-trek-campaign'], ['footer', '.site-footer']]) {
        await page.locator(selector).screenshot({ path: `${directory}/${theme}-${width}-${name}.png` });
      }
      await page.getByRole('button', { name: 'Show tropical campaign', exact: true }).click();
      await page.locator('.campaign-wrap').screenshot({ path: `${directory}/${theme}-${width}-islands.png` });
    }
    const metrics = await page.evaluate(() => ({
      viewport: innerWidth, scrollWidth: document.documentElement.scrollWidth,
      cards: [...document.querySelectorAll('.poster-trip')].filter(el => el.getBoundingClientRect().width > 0).slice(0, 20).map(el => ({ w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height) })),
      brokenImages: [...document.images].filter(img => img.complete && !img.naturalWidth).map(img => img.getAttribute('src')),
    }));
    console.log(JSON.stringify({ width, theme, ...metrics, errors }));
    await writeFile(`${directory}/${theme}-${width}-metrics.json`, JSON.stringify({ ...metrics, errors }, null, 2));
    await page.close();
  }
} finally { await browser.close(); }
