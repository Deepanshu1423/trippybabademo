import { test, expect } from '@playwright/test';

test('theme toggle reveals from its centre and persists through navigation and reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  const toggle = page.getByRole('switch', { name: 'Dark theme' });
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await expect(page.locator('.site-header .original-logo')).toHaveAttribute('src', /plain_logo/);
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.adventure-copy h1')!).opacity === '1');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const animations = await page.evaluate(() => document.getAnimations().filter(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)').map(animation => (animation.effect as KeyframeEffect).getKeyframes()));
  expect(animations.length).toBe(1);
  expect(animations[0][0].clipPath).toMatch(/^circle\(0px at /);
  await page.waitForFunction(() => !document.getAnimations().some(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)'));
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await page.waitForFunction(() => !document.getAnimations().some(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)'));
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-checked', 'true');
  await page.waitForFunction(() => !document.getAnimations().some(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)'));
  await page.goto('/packages');
  await expect(toggle).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(16, 22, 25)');
  await expect(page.locator('.package-card').first()).toHaveCSS('background-color', 'rgb(25, 34, 38)');
  await page.reload();
  await expect(toggle).toHaveAttribute('aria-checked', 'true');
  await toggle.focus();
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(250, 251, 249)');
  expect(errors).toEqual([]);
});

test('system theme and reduced motion work without animation', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/contact');
  const toggle = page.getByRole('switch', { name: 'Dark theme' });
  await expect(toggle).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('.page-opening-curtain')).toHaveCSS('display', 'none');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(await page.evaluate(() => document.getAnimations().filter(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)').length)).toBe(0);
  await page.reload();
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await expect(page.locator('input').first()).toHaveCSS('color', 'rgb(25, 45, 40)');
});

test('themes keep the homepage and forms within small viewports', async ({ page }) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 950 });
    await page.goto('/');
    const toggle = page.getByRole('switch', { name: 'Dark theme' });
    await expect(toggle).toBeInViewport();
    for (let i = 0; i < 2; i++) {
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.locator('.hero-scene img').first()).toHaveCSS('filter', 'none');
      await page.screenshot({ path: `artifacts/previews/theme-${await page.locator('html').getAttribute('data-theme')}-${width}.png`, caret: 'initial', scale: 'css' });
      await toggle.click();
    }
  }
  expect(errors).toEqual([]);
});
