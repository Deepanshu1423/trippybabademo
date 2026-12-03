import { expect, test } from '@playwright/test';

test('blue-hour hero keeps its heading light in both themes', async ({ page }) => {
  await page.goto('/');
  const heading = page.locator('.adventure-copy h1');
  const image = page.locator('.adventure-hero .hero-scene img');
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  for (const theme of ['light', 'dark']) {
    await page.evaluate(theme => document.documentElement.dataset.theme = theme, theme);
    await expect(heading).toHaveCSS('color', 'rgb(248, 248, 248)');
    await expect(image).toHaveAttribute('src', /kashmir-blue-hour/);
  }
});

test('all wide poster collections advance and loop automatically', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.adventure-copy h1')).toBeVisible();
  await page.clock.install();
  await page.mouse.move(0, 0);
  for (const collection of ['seasonal', 'packages', 'backpacking', 'treks']) {
    const section = page.locator(`[data-panorama-collection="${collection}"]`);
    await section.scrollIntoViewIfNeeded();
    const dots = section.locator('.panorama-pagination button:not(.panorama-playback)');
    await expect(dots.first()).toHaveAttribute('aria-pressed', 'true');
    for (let i = 1; i <= await dots.count(); i++) {
      // Let visibility observers and React commit before advancing the timer.
      await page.waitForTimeout(150);
      await page.clock.fastForward(5100);
      await expect(dots.nth(i % await dots.count())).toHaveAttribute('aria-pressed', 'true');
    }
  }
});

test('poster playback pauses on hover and respects reduced motion', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('[data-panorama-collection="seasonal"]');
  await section.scrollIntoViewIfNeeded();
  await page.clock.install();
  await section.hover();
  await page.clock.fastForward(10000);
  await expect(section.locator('[data-poster-id]')).toHaveAttribute('data-poster-id', 'winter-panorama');
  await page.mouse.move(0, 0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(section.locator('.panorama-playback')).toHaveCount(0);
  await page.clock.fastForward(10000);
  await expect(section.locator('[data-poster-id]')).toHaveAttribute('data-poster-id', 'winter-panorama');
});

test('trip poster rows and phone decks advance automatically', async ({ page }, info) => {
  await page.goto('/');
  const section = page.locator('.showcase-upcoming');
  await section.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  const dots = section.locator('.showcase-dots button');
  await expect.poll(() => dots.count()).toBeGreaterThan(1);
  await expect(dots.first()).toHaveAttribute('aria-pressed', 'true');
  // Native smooth scrolling uses the browser animation clock.
  await expect(dots.nth(1)).toHaveAttribute('aria-pressed', 'true', { timeout: 10000 });
  if (info.project.name === 'mobile') {
    await expect(section.locator('.mobile-card-deck')).toHaveAttribute('data-active-index', '1');
  } else {
    await expect.poll(() => section.locator('.poster-carousel').evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  }
});
