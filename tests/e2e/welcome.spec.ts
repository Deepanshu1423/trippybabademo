import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] }, reducedMotion: 'reduce' });

test('first visit opens at five seconds and dismissal persists across pages and reload', async ({ page }, info) => {
  const time = new Date('2026-12-01T06:00:00Z');
  await page.clock.install({ time });
  await page.clock.pauseAt(time);
  await page.goto('/');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('trippybaba-wishlist'))).not.toBeNull();
  const dialog = page.getByRole('dialog', { name: 'Plan Your Next Trip' });
  await page.clock.runFor(4999);
  await expect(dialog).not.toBeVisible();
  await page.clock.runFor(1);
  await expect(dialog).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect.poll(() => dialog.locator('.welcome-artwork img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await page.screenshot({ path: `artifacts/previews/welcome-light-${info.project.name}.png` });
  await expect(dialog.getByRole('button', { name: 'Close trip planner' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await page.goto('/packages');
  await page.clock.runFor(6000);
  await expect(dialog).not.toBeVisible();
  await page.reload();
  await page.clock.runFor(6000);
  await expect(dialog).not.toBeVisible();
});

test('dark popup validates required fields and completes a demo enquiry', async ({ page }, info) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const dialog = page.getByRole('dialog', { name: 'Plan Your Next Trip' });
  await expect(dialog).toBeVisible({ timeout: 10000 });
  await expect(dialog).toHaveCSS('background-color', 'rgb(6, 36, 63)');
  await dialog.getByRole('button', { name: 'Let’s Trippy' }).click();
  await expect(dialog.getByText('Please enter your full name.')).toBeVisible();
  await expect(dialog.getByText('Enter a valid mobile number.')).toBeVisible();
  await expect(dialog.getByText('Please select your kind of trip.')).toBeVisible();
  await dialog.getByLabel('Full name (required)', { exact: true }).fill('Demo Traveller');
  await dialog.getByLabel('Email', { exact: true }).fill('traveller@example.com');
  await dialog.getByLabel('Mobile number (required)', { exact: true }).fill('9876543210');
  await dialog.getByLabel('What kind of trip do you prefer?').selectOption('Backpacking Trips');
  await dialog.getByLabel('Where do you want to go?').selectOption('Kashmir');
  await dialog.getByRole('checkbox').uncheck();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: `artifacts/previews/welcome-dark-${info.project.name}.png` });
  await dialog.getByRole('button', { name: 'Let’s Trippy' }).click();
  await expect(dialog.getByRole('status')).toContainText('No enquiry has been sent or personal details saved.');
  await dialog.getByRole('link', { name: 'Explore trips', exact: true }).click();
  await expect(page).toHaveURL(/\/packages$/);
  await expect(dialog).not.toBeVisible();
});

test('manual enquiry takes priority over the automatic popup', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open travel assistance' }).click();
  const enquiry = page.locator('.enquiry-dialog');
  await expect(enquiry).toBeVisible();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('trippybaba-welcome-seen'))).toBe('true');
  await page.waitForTimeout(5500);
  await expect(page.getByRole('dialog', { name: 'Plan Your Next Trip' })).not.toBeVisible();
  await expect(enquiry).toBeVisible();
  await enquiry.getByRole('button', { name: 'Close enquiry' }).click();
});

test('statistics sit on a clear local image and fit the viewport', async ({ page }, info) => {
  await page.addInitScript(() => localStorage.setItem('trippybaba-welcome-seen', 'true'));
  await page.goto('/');
  const strip = page.getByRole('region', { name: 'Discover TrippyBaba' });
  await strip.scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator('.adventure-hero .hero-scene img').first().evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await expect(strip.locator('.adventure-stats > div')).toHaveCount(4);
  await expect(strip).toContainText('13597+');
  await expect(strip).toContainText('80000+');
  await expect(strip).toContainText('50+');
  await expect(strip).toContainText('10 Years+');
  await expect(page.locator('.adventure-hero .travel-stats-banner')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await strip.screenshot({ path: `artifacts/previews/stats-banner-${info.project.name}.png` });
});
