import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const folder = 'artifacts/previews/winter-collage';
await mkdir(folder, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const [width, theme] of [[1600, 'light'], [1440, 'light'], [1440, 'dark'], [390, 'light'], [320, 'dark']]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    await page.addInitScript(theme => { localStorage.setItem('trippybaba-welcome-seen', 'true'); localStorage.setItem('trippybaba-theme', theme); }, theme);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:3000/');
    await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
    await page.locator('.panorama-winter-panorama').scrollIntoViewIfNeeded();
    await page.evaluate(async () => { await document.fonts.ready; await document.querySelector('.panorama-winter-panorama img').decode(); });
    await page.locator('.campaign-wrap').screenshot({ path: `${folder}/${theme}-${width}.png` });
    const metrics = await page.locator('.panorama-winter-panorama').evaluate(el => ({ width: innerWidth, overflow: document.documentElement.scrollWidth > innerWidth, banner: Math.round(el.clientHeight), headingFont: getComputedStyle(el.querySelector('h2')).fontFamily, cta: el.querySelector('a').getAttribute('href') }));
    console.log(JSON.stringify({ ...metrics, theme, errors }));
    await page.getByRole('button', { name: 'Show tropical campaign', exact: true }).click();
    if (!await page.getByRole('heading', { name: 'A little further. A little bluer.' }).isVisible()) throw new Error('Campaign switch failed');
    await page.getByRole('button', { name: 'Show winter campaign', exact: true }).click();
    await page.close();
  }
} finally { await browser.close(); }
