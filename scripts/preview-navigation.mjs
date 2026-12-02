import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const directory = 'artifacts/previews/navigation-refinement';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const results = [];
try {
  for (const [width, theme] of [[1440, 'light'], [1440, 'dark'], [1280, 'light']]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    await page.addInitScript(theme => { localStorage.setItem('trippybaba-welcome-seen', 'true'); localStorage.setItem('trippybaba-theme', theme); }, theme);
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
    for (const [label, id] of [['Group Trips', 'group'], ['Customized', 'customized'], ['Trending', 'trending'], ['More', 'more']]) {
      await page.getByRole('button', { name: `Show ${label} menu`, exact: true }).hover();
      const panel = page.locator(`#nav-panel-${id}`);
      await expect(panel).toBeVisible();
      const metrics = await panel.evaluate(el => ({
        height: el.getBoundingClientRect().height, width: el.getBoundingClientRect().width,
        iconColours: [...el.querySelectorAll('.menu-icon')].map(icon => getComputedStyle(icon).color),
        overflow: document.documentElement.scrollWidth > innerWidth,
        clipped: [...el.querySelectorAll('.compact-menu-links > a')].some(link => link.scrollWidth > link.clientWidth),
      }));
      if (metrics.height > 422 || metrics.overflow || metrics.clipped) throw new Error(JSON.stringify({ width, theme, id, ...metrics }));
      await panel.screenshot({ path: `${directory}/${theme}-${width}-${id}.png` });
      results.push({ viewport: width, theme, id, ...metrics });
      console.log(JSON.stringify({ viewport: width, theme, id, height: metrics.height, iconColours: metrics.iconColours }));
      await page.keyboard.press('Escape');
    }
    await page.close();
  }
  await writeFile(`${directory}/metrics.json`, JSON.stringify(results, null, 2));
} finally { await browser.close(); }
