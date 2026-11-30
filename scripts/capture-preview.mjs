import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const origin = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:3000';
await mkdir('test-results', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const width of [1440, 768, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    for (const path of ['/', '/packages', '/upcoming-trips', '/destinations', '/customized-trips', '/contact', '/about', '/blogs', '/packages/kashmir-a-little-piece-of-paradise']) {
      await page.goto(`${origin}${path}`);
      await page.evaluate(async () => {
        for (let top = 0; top < document.body.scrollHeight; top += 800) {
          window.scrollTo({ top, behavior: 'instant' });
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      const overflow = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth, elements: [...document.querySelectorAll('body *')].filter(el => el.getBoundingClientRect().right > innerWidth + 2 && getComputedStyle(el).position !== 'absolute' && getComputedStyle(el).position !== 'fixed').slice(0, 6).map(el => el.className) }));
      if (overflow.scroll > overflow.width) throw new Error(`Overflow at ${width}px ${path}: ${JSON.stringify(overflow)}`);
      if (path === '/' || width === 390 && path.includes('kashmir')) {
        await page.screenshot({ path: `test-results/preview-${width}${path === '/' ? '-home' : '-detail'}.png`, fullPage: true });
        if (path === '/') {
          await page.screenshot({ path: `test-results/viewport-${width}.png`, fullPage: false });
          await page.locator('.showcase-seasonal').screenshot({ path: `test-results/seasonal-${width}.png` });
        }
      }
      console.log(`Layout OK: ${width}px ${path}`);
    }
    await page.close();
  }
} finally { await browser.close(); }
