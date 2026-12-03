import { test, expect } from '@playwright/test';
import { packages } from '../../src/features/packages/data/packages';
import { destinations } from '../../src/features/destinations/data/destinations';
import { blogs } from '../../src/features/blogs/data/blogs';

test('homepage imagery, slider, search and responsive layout', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Book your');
  await page.getByRole('button', { name: 'Show Bali', exact: true }).click();
  await expect(page.locator('.hero-destination-name')).toHaveText('Bali');
  await page.getByRole('button', { name: 'Show Kashmir', exact: true }).click();
  await expect.poll(() => page.locator('.hero-scene img').first().evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await page.screenshot({ path: `test-results/home-${info.project.name}.png`, fullPage: false, caret: 'initial' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByLabel('Destination', { exact: true }).fill('bali');
  await page.getByLabel('Travel month', { exact: true }).selectOption('December');
  await page.getByRole('button', { name: 'Find My Trip' }).click();
  await expect(page).toHaveURL(/destination=bali.*month=December/);
  await expect(page.locator('.package-grid .package-card')).toHaveCount(2);
  expect(errors).toEqual([]);
});

test('homepage collections filter trips, open enquiries and switch campaigns', async ({ page }, info) => {
  await page.goto('/');
  const seasonal = page.locator('.showcase-seasonal');
  await seasonal.getByRole('tab', { name: 'North East', exact: true }).click();
  await expect(seasonal.locator('.poster-trip')).toHaveCount(1);
  await expect(seasonal.locator('.poster-trip')).toContainText('Meghalaya');
  await seasonal.getByRole('button', { name: 'Get a Quote', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: /Let’s make it/ });
  await expect(dialog.getByLabel('Destination', { exact: false })).toHaveValue(/Meghalaya/);
  await dialog.getByRole('button', { name: 'Close enquiry' }).click();
  await page.getByRole('button', { name: 'Show tropical campaign' }).click();
  await expect(page.getByRole('heading', { name: 'A little further. A little bluer.' })).toBeVisible();
  const upcoming = page.locator('.showcase-upcoming');
  await upcoming.getByRole('tab', { name: 'International', exact: true }).click();
  await upcoming.getByRole('button', { name: 'Feb', exact: true }).click();
  await expect(upcoming.locator('.poster-trip').first()).toContainText('Feb');
  await upcoming.getByRole('button', { name: 'May', exact: true }).click();
  await expect(upcoming.locator('.poster-trip')).toHaveCount(0);
  await upcoming.getByRole('button', { name: 'Show all months' }).click();
  await expect(upcoming.locator('.poster-trip').first()).toBeVisible();
  const best = page.locator('.showcase-bestsellers');
  await best.getByRole('tab', { name: 'All Girls', exact: true }).click();
  await expect(best.locator('.poster-trip')).toHaveCount(2);
  if (info.project.name === 'mobile') {
    await best.getByRole('button', { name: 'Next Best Sellers', exact: true }).click();
    await expect(best.getByRole('button', { name: 'Show Best Sellers page 2' })).toHaveAttribute('aria-pressed', 'true');
  }
  const custom = page.locator('.custom-collection');
  await custom.getByRole('tab', { name: 'Within India', exact: true }).click();
  await custom.locator('a[href="/destinations/himachal"]').click();
  await expect(page).toHaveURL('/destinations/himachal');
});

test('package filters, sorting, load more and empty states', async ({ page }, info) => {
  await page.goto('/packages');
  if (info.project.name === 'mobile') await expect(page.locator('.deck-package')).toHaveAttribute('data-total', '9');
  else await expect(page.locator('.package-grid .package-card')).toHaveCount(9);
  await page.getByRole('button', { name: /A few more adventures/ }).click();
  if (info.project.name === 'mobile') await expect(page.locator('.deck-package')).toHaveAttribute('data-total', '18');
  else await expect(page.locator('.package-grid .package-card')).toHaveCount(18);
  await page.getByLabel('Sort packages').selectOption('price-asc');
  await expect(page.locator('.package-grid .package-card').first()).toContainText('Rishikesh');
  if (info.project.name === 'mobile') await page.getByRole('button', { name: 'Filters', exact: true }).click();
  const panel = page.locator(info.project.name === 'mobile' ? '.filter-drawer' : '.desktop-filters');
  await panel.getByPlaceholder('Search a place…').fill('Kashmir');
  await expect(page).toHaveURL(/destination=Kashmir/);
  await panel.getByLabel('Your travel mood').selectOption('Honeymoon Packages');
  if (info.project.name === 'mobile') await page.getByRole('button', { name: /Show .* adventures/ }).click();
  await expect(page.locator('.package-grid .package-card')).toHaveCount(1);
  await expect(page.locator('.package-grid')).toContainText('Kashmir for Two');
  await page.goto('/packages?destination=nowhere');
  await expect(page.getByRole('heading', { name: 'The right trip is still out there.' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters', exact: true }).click();
  if (info.project.name === 'mobile') await expect(page.locator('.deck-package')).toHaveAttribute('data-total', '9');
  else await expect(page.locator('.package-grid .package-card')).toHaveCount(9);
});

test('wishlist survives reload and can be removed', async ({ page }) => {
  await page.goto('/packages');
  await page.getByRole('button', { name: /Save Kashmir:.*to wishlist/ }).click();
  await page.goto('/wishlist');
  await expect(page.locator('.package-grid .package-card')).toHaveCount(1);
  await page.reload();
  await expect(page.locator('.package-grid .package-card')).toHaveCount(1);
  await page.getByRole('button', { name: /Remove Kashmir:.*from wishlist/ }).click();
  await expect(page.getByRole('heading', { name: 'A little room for your travel dreams.' })).toBeVisible();
});

test('package gallery, itinerary, download and enquiry validation', async ({ page }) => {
  await page.goto(`/packages/${packages[0].slug}`);
  await page.getByRole('button', { name: 'View gallery image 2', exact: true }).click();
  await expect(page.getByRole('button', { name: 'View gallery image 2', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: /DAY 02/ }).click();
  await expect(page.locator('#day-2')).toBeVisible();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Itinerary', exact: true }).first().click();
  expect((await download).suggestedFilename()).toContain('-itinerary.txt');
  await page.getByRole('button', { name: 'Enquire Now', exact: true }).first().click();
  const dialog = page.getByRole('dialog', { name: /Let’s make it/ });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel('Destination', { exact: false })).toHaveValue(/Kashmir/);
  await dialog.getByRole('button', { name: 'Get my personalised plan' }).click();
  await expect(dialog.getByText('Please enter your full name.')).toBeVisible();
  await dialog.getByLabel('Full name').fill('Demo Traveller');
  await dialog.getByLabel('Mobile number').fill('9876543210');
  await dialog.getByLabel('Email address').fill('demo@example.com');
  await dialog.getByLabel('Preferred travel date').fill('2027-12-15');
  await dialog.getByLabel('Budget per person').selectOption({ label: '₹15,000–₹30,000' });
  await dialog.getByRole('button', { name: 'Get my personalised plan' }).click();
  await expect(dialog.getByRole('heading', { name: 'Your adventure is taking shape!' })).toBeVisible();
  await expect(dialog).toContainText('Your details have not been sent or stored');
});

test('departures, FAQ and navigation work', async ({ page }, info) => {
  await page.goto('/upcoming-trips');
  await page.getByRole('tab', { name: 'Around the world' }).click();
  await page.getByLabel('Departure month').selectOption('February');
  await expect(page.locator('.departure-card').first()).toContainText('Feb');
  await page.goto('/contact');
  const question = page.getByRole('button', { name: 'Can I join a group trip as a solo traveller?' });
  await question.click();
  await expect(question).toHaveAttribute('aria-expanded', 'true');
  if (info.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    const nav = page.getByRole('dialog', { name: 'Mobile navigation' });
    await nav.getByRole('button', { name: 'Expand Customized' }).click();
    await nav.getByRole('link', { name: 'Kerala', exact: true }).click();
    await expect(page).toHaveURL('/destinations/kerala');
    await expect(nav).not.toBeVisible();
  } else {
    await page.getByRole('button', { name: 'Show Customized menu' }).hover();
    await page.locator('.mega-image-grid').getByRole('link', { name: 'Kerala', exact: true }).click();
    await expect(page).toHaveURL('/destinations/kerala');
  }
});

test('all requested routes and local image files respond', async ({ page, request }, info) => {
  test.skip(info.project.name === 'mobile', 'Route coverage is independent of viewport.');
  const routes = ['/', '/packages', '/packages/domestic', '/packages/international', '/destinations', '/upcoming-trips', '/customized-trips', '/about', '/contact', '/blogs', '/wishlist', '/policies/privacy', '/policies/terms', '/policies/cancellation', ...packages.map(p => `/packages/${p.slug}`), ...destinations.map(d => `/destinations/${d.slug}`), ...blogs.map(b => `/blogs/${b.slug}`)];
  for (const route of routes) {
    const response = await request.get(route);
    expect(response.status(), route).toBe(200);
  }
  const missing = await request.get('/this-trip-does-not-exist');
  expect(missing.status()).toBe(404);
  const images = new Set([...packages.flatMap(p => p.images), ...['kashmir', 'himachal', 'bali', 'thailand'].map(p => `/images/hero/${p}.jpg`)]);
  for (const src of images) expect((await request.get(src)).status(), src).toBe(200);
  await page.goto('/destinations');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
