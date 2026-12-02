import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

test.beforeEach(async ({}, info) => {
  test.skip(info.project.name !== 'desktop', 'This audit explicitly covers phone, tablet and desktop widths.');
});

test('key routes fit five widths in both themes with aligned catalog cards', async ({ page }) => {
  test.setTimeout(180000);
  const errors: string[] = [];
  const measurements: unknown[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await mkdir('artifacts/ui-audit', { recursive: true });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const route of ['/', '/packages', '/packages/kashmir-a-little-piece-of-paradise', '/destinations', '/contact']) {
        await page.goto(route);
        await expect(page.locator('main h1')).toBeVisible();
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await page.evaluate(() => document.fonts.ready);
        await expect(page.locator('body')).toHaveCSS('font-family', /Outfit/i);
        await expect(page.locator('main h1')).toHaveCSS('font-family', /Outfit/i);
        await expect(page.locator('main h1')).toHaveCSS('font-weight', /700|800/);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${theme} ${width}px ${route}`).toBe(true);
        const logo = page.locator('.site-header .original-logo');
        const logoBounds = await logo.boundingBox();
        expect(logoBounds).not.toBeNull();
        expect(logoBounds!.width / logoBounds!.height).toBeCloseTo(5080 / 2112, 1);
        await expect(logo).toHaveCSS('position', 'static');
        await expect(page.locator('.site-header .theme-toggle')).toHaveCSS('height', '44px');
        if (width > 1200) await expect(page.getByRole('button', { name: 'Open navigation' })).not.toBeVisible();
        if (route === '/packages' && width > 1000) await expect(page.getByRole('button', { name: 'Filters', exact: true })).not.toBeVisible();
        await expect(page.locator('.site-footer')).toHaveCSS('background-color', 'rgb(0, 24, 48)');
        if (route === '/packages') {
          if (width > 700) {
            const buttons = await page.locator('.package-card .package-actions').evaluateAll(elements => elements.slice(0, 2).map(el => el.getBoundingClientRect().bottom));
            expect(Math.abs(buttons[0] - buttons[1])).toBeLessThanOrEqual(1);
          } else {
            const card = page.locator('.deck-front .package-card');
            expect(await card.evaluate(el => el.scrollHeight <= el.clientHeight + 1)).toBe(true);
          }
        }
        const styles = await page.evaluate(() => Object.fromEntries(['h1', '.desktop-nav', '.btn', 'input', '.site-footer', '.package-title h3', '.package-price strong', '.package-meta', '.filter-field', '.enquiry-form label'].map(selector => {
          const element = document.querySelector(selector);
          return [selector, element ? { fontSize: getComputedStyle(element).fontSize, fontFamily: getComputedStyle(element).fontFamily, fontWeight: getComputedStyle(element).fontWeight, color: getComputedStyle(element).color } : null];
        })));
        for (const [selector, style] of Object.entries(styles)) {
          if (style) expect(style.fontFamily, `${theme} ${width}px ${route} ${selector}`).toMatch(/Outfit/i);
        }
        measurements.push({ theme, width, route, styles });
        if (route === '/contact') {
          await page.getByRole('button', { name: 'Open travel assistance' }).click();
          const dialog = page.locator('.enquiry-dialog');
          await expect(dialog).toBeVisible();
          expect((await dialog.boundingBox())!.width).toBeLessThanOrEqual(width);
          const ids = await page.locator('[id]').evaluateAll(elements => elements.map(el => el.id));
          expect(new Set(ids).size).toBe(ids.length);
          await dialog.getByRole('button', { name: 'Close enquiry' }).click();
          await expect(dialog).not.toBeVisible();
        }
        if ([375, 1440].includes(width) && ['/', '/packages', '/packages/kashmir-a-little-piece-of-paradise'].includes(route)) {
          const name = route === '/' ? 'home' : route === '/packages' ? 'packages' : 'detail';
          await page.screenshot({ path: `artifacts/ui-audit/${name}-${theme}-${width}.png`, scale: 'css' });
        }
      }
    }
  }
  expect(errors).toEqual([]);
  await writeFile('artifacts/ui-audit/after.json', JSON.stringify(measurements, null, 2));
});

test('semantic text, error and control colors meet AA contrast in both modes', async ({ page }) => {
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Get my personalised plan' }).click();
    await expect(page.locator('.field-error').first()).toBeVisible();
    const ratios = await page.evaluate(() => {
      const sample = document.createElement('div'); document.body.append(sample);
      const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1;
      const ctx = canvas.getContext('2d')!;
      function rgb(value: string) { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = value; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3); }
      function luminance(color: number[]) { return color.map(c => { const n = c / 255; return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4; }).reduce((sum, c, i) => sum + c * [.2126, .7152, .0722][i], 0); }
      function contrast(foreground: string, background: string) { sample.style.color = `var(${foreground})`; sample.style.backgroundColor = `var(${background})`; const style = getComputedStyle(sample); const a = luminance(rgb(style.color)), b = luminance(rgb(style.backgroundColor)); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
      const result = {
        text: contrast('--text', '--surface'), muted: contrast('--muted', '--surface-soft'),
        primary: contrast('--primary-foreground', '--primary'), accent: contrast('--accent', '--surface'),
        error: contrast('--danger', '--surface'), control: contrast('--control-border', '--surface'),
        footer: contrast('--footer-muted', '--footer'),
      };
      sample.remove(); return result;
    });
    for (const [role, ratio] of Object.entries(ratios)) expect(ratio, `${theme} ${role}: ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(role === 'control' ? 3 : 4.5);
    const ids = await page.locator('[id]').evaluateAll(elements => elements.map(el => el.id));
    expect(new Set(ids).size).toBe(ids.length);
    await page.goto('/');
    const search = page.locator('#hero-destination');
    await expect(search).toHaveCount(1);
    await expect(search).toBeVisible();
    await search.focus();
    await expect(search).toBeFocused();
    await expect(search).toHaveCSS('outline-color', theme === 'dark' ? 'rgb(179, 216, 242)' : 'rgb(8, 64, 120)');
  }
});

test('navigation exposes the current section and returns focus when closed', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/packages');
  const trigger = page.getByRole('button', { name: 'Show Group Trips menu' });
  await expect(trigger).toHaveAttribute('data-route-active', 'true');
  await trigger.focus(); await trigger.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await page.locator('.mega-all-link').focus(); await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
  await page.setViewportSize({ width: 375, height: 812 });
  const menu = page.getByRole('button', { name: 'Open navigation' });
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('dialog', { name: 'Mobile navigation' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
});
