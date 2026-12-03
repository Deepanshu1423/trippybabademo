import { expect, test } from '@playwright/test';

test('hero inset follows every destination with animated changes', async ({ page }) => {
  await page.goto('/');
  for (const place of ['Himachal', 'Bali', 'Thailand', 'Kashmir']) {
    await page.getByRole('button', { name: `Show ${place}`, exact: true }).click();
    const preview = page.getByRole('img', { name: `${place} preview`, exact: true });
    await expect(preview).toBeVisible();
    await expect(preview).toHaveAttribute('src', new RegExp(`${place.toLowerCase()}\\.jpg`));
    await expect(page.locator('.hero-destination-name')).toHaveText(place);
  }
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('footer is compact and motion preferences stop phone and entrance animation', async ({ page }, info) => {
  await page.goto('/contact');
  await expect(page.locator('.site-footer')).toHaveCSS('padding-top', info.project.name === 'mobile' ? '20px' : '22px');
  await expect(page.locator('.site-footer .footer-grid')).toHaveCSS('padding-top', '18px');
  if (info.project.name === 'desktop') await expect(page.locator('.nav-concierge .lucide-phone')).toHaveCSS('animation-name', 'phone-ring');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await expect(page.locator('.nav-concierge .lucide-phone')).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.site-footer')).toBeVisible();
});
