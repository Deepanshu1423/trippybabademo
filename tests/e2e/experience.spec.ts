import { expect, test } from '@playwright/test';

test('hero uses one fixed Kashmir panorama without inset or carousel controls', async ({ page }) => {
  await page.goto('/');
  const hero = page.getByRole('region', { name: 'Discover Kashmir', exact: true });
  await expect(hero.locator('img')).toHaveCount(1);
  await expect(hero.locator('img')).toHaveAttribute('src', /kashmir-blue-hour/);
  await expect(hero.locator('.headline-photo, .hero-dots')).toHaveCount(0);
  await expect(page.locator('.hero-destination-name')).toHaveText('Kashmir');
  await expect(page.locator('.hero-destination-name')).toHaveAttribute('href', '/destinations/kashmir');
  await page.clock.install();
  await page.clock.fastForward(30000);
  await expect(hero.locator('img')).toHaveCount(1);
  await expect(hero.locator('img')).toHaveAttribute('src', /kashmir-blue-hour/);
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
