import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
const directory = 'artifacts/poster-exports';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const exports = [];
try {
  const page = await browser.newPage({ viewport: { width: 3864, height: 1200 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await page.addInitScript(() => { localStorage.setItem('trippybaba-welcome-seen', 'true'); localStorage.setItem('trippybaba-theme', 'light'); });
  await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
  for (const collection of ['seasonal', 'packages', 'backpacking', 'treks']) {
    const section = page.locator(`[data-panorama-collection="${collection}"]`);
    for (const button of await section.locator('.panorama-pagination button').all()) {
      await button.click();
      await section.locator('img').evaluate(img => img.decode());
      await page.evaluate(() => document.fonts.ready);
      const frame = section.locator('[data-wide-poster]');
      await frame.evaluate(el => el.scrollIntoView({ block: 'center' }));
      const id = await frame.getAttribute('data-poster-id');
      const file = `${directory}/${id}.png`;
      const rendered = await frame.screenshot();
      const capture = await sharp(rendered).metadata();
      // Chromium can round a fractional element origin outward by one pixel.
      if (capture.width !== 3840 || capture.height < 764 || capture.height > 765) throw new Error(`${id}: unexpected browser capture bounds`);
      await sharp(rendered).extract({ left: 0, top: 0, width: 3840, height: 764 }).png().toFile(file);
      const { width, height } = await sharp(file).metadata();
      if (width !== 3840 || height !== 764) throw new Error(`${id}: wrong export size ${width} x ${height}`);
      exports.push({ id, file, width, height });
      console.log(`Exported ${id}: ${width} x ${height}`);
    }
  }
  await writeFile(`${directory}/manifest.json`, JSON.stringify(exports, null, 2));
} finally { await browser.close(); }
