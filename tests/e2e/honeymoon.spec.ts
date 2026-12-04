import { test, expect } from '@playwright/test';

test('honeymoon destination collections and gallery work', async ({ page }) => {
  await page.goto('/honeymoon-trips');
  await expect(page.getByRole('heading', { name: 'Honeymoon Trips', exact: true })).toBeVisible();
  const explorer = page.getByRole('region', { name: 'Explore honeymoon destinations' });
  await expect(explorer.locator('.hm-tour-card')).toHaveCount(4);
  await explorer.getByRole('button', { name: 'Goa', exact: true }).click();
  await expect(explorer.locator('.hm-tour-card')).toHaveCount(3);
  await expect(explorer.locator('.hm-tour-card').first()).toContainText('Goa');
  await explorer.getByRole('button', { name: 'Karnataka', exact: true }).click();
  await expect(explorer.locator('.hm-tour-card')).toHaveCount(7);
  await explorer.getByRole('button', { name: 'Next Karnataka honeymoon tours', exact: true }).click();
  await expect.poll(() => explorer.locator('.hm-tour-track').evaluate(node => node.scrollLeft)).toBeGreaterThan(0);
  await explorer.getByRole('button', { name: 'International', exact: true }).click();
  await explorer.getByRole('button', { name: 'Bhutan', exact: true }).click();
  await expect(explorer.locator('.hm-tour-card').first()).toContainText('Bhutan');
  const easy = page.getByRole('region', { name: 'Easy international escapes' });
  for (const name of ['Thailand', 'Bhutan', 'Mauritius', 'Bali']) {
    await easy.getByRole('button', { name, exact: true }).click();
    await expect(easy.locator('.hm-tour-card')).toHaveCount(4);
    await expect(easy.locator('.hm-tour-card').first()).toContainText(name);
  }
  await page.getByRole('button', { name: /^Open gallery photo 7:/ }).click();
  const gallery = page.getByRole('dialog', { name: 'Honeymoon photo gallery' });
  await expect(gallery).toBeVisible();
  await expect(gallery).toContainText('7 / 10');
  await gallery.getByRole('button', { name: 'Next gallery photo' }).click();
  await expect(gallery).toContainText('8 / 10');
  await page.keyboard.press('Escape');
  await expect(gallery).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('honeymoon tour details lead to a matching personalised enquiry', async ({ page }) => {
  await page.goto('/honeymoon-trips');
  await page.getByRole('link', { name: /^Explore Shimla Tour Package/ }).click();
  await expect(page).toHaveURL(/\/honeymoon-trips\/shimla-/, { timeout: 30000 });
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Shimla');
  await page.getByRole('button', { name: 'Plan this honeymoon', exact: true }).click();
  const enquiry = page.locator('.enquiry-dialog');
  await expect(enquiry).toBeVisible();
  await expect(enquiry.getByLabel('Destination', { exact: false })).toHaveValue(/Shimla/);
  await enquiry.getByRole('button', { name: 'Close enquiry' }).click();
  await expect(enquiry).not.toBeVisible();
});

test('honeymoon navigation, FAQs and newsletter work', async ({ page }, info) => {
  await page.goto('/');
  if (info.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
    const menu = page.getByRole('dialog', { name: 'Mobile navigation' });
    await menu.getByRole('button', { name: 'Expand Customized', exact: true }).click();
    await menu.getByRole('link', { name: 'Honeymoon Packages', exact: true }).click();
  } else {
    await page.getByRole('button', { name: 'Show Customized menu', exact: true }).hover();
    await page.getByRole('link', { name: 'Honeymoon Packages Extraordinary escapes for two', exact: true }).click();
  }
  await expect(page).toHaveURL('/honeymoon-trips');
  const faq = page.locator('.hm-faq');
  await expect(faq.locator('details')).toHaveCount(4);
  await faq.locator('summary').first().click();
  await expect(faq.locator('details').first()).toHaveAttribute('open', '');
  await faq.getByRole('button', { name: 'View More', exact: true }).click();
  await expect(faq.locator('details')).toHaveCount(8);
  await page.getByLabel('Email for travel inspiration', { exact: true }).fill('couple@example.com');
  await page.getByRole('button', { name: 'Subscribe', exact: true }).click();
  await expect(page.locator('.hm-newsletter-status')).toContainText('Demo signup complete');
});
