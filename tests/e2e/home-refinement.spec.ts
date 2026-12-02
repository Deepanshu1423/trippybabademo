import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
});

test('homepage poster collections share dimensions and preserve the phone deck', async ({ page }, info) => {
  const selector = info.project.name === 'mobile' ? '.showcase .deck-front .poster-trip' : '.showcase .home-poster-slot .poster-trip';
  await expect(page.locator('.showcase-treks')).toBeVisible();
  if (info.project.name === 'mobile') await expect(page.locator(selector)).toHaveCount(5);
  else await expect(page.locator(selector).first()).toBeVisible();
  const sizes = await page.locator(selector).evaluateAll(cards => cards.map(card => ({ width: card.clientWidth, height: card.clientHeight })));
  expect(sizes.length).toBeGreaterThanOrEqual(4);
  expect(Math.max(...sizes.map(size => size.width)) - Math.min(...sizes.map(size => size.width))).toBeLessThanOrEqual(1);
  expect(Math.max(...sizes.map(size => size.height)) - Math.min(...sizes.map(size => size.height))).toBeLessThanOrEqual(1);
  if (info.project.name === 'desktop') expect(sizes[0].width / sizes[0].height).toBeCloseTo(.77, 2);
  else await expect(page.locator('.showcase-treks .deck-navigation')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('travel postcards change destination and the newsletter demo stays local', async ({ page }) => {
  const gallery = page.locator('.home-postcards');
  await expect(gallery.getByRole('link', { name: 'Explore Himachal', exact: true })).toHaveAttribute('href', '/destinations/himachal');
  await gallery.getByRole('button', { name: 'Next travel postcard', exact: true }).click();
  await expect(gallery.getByRole('link', { name: 'Explore Ladakh', exact: true })).toHaveAttribute('href', '/destinations/ladakh');
  await gallery.getByRole('button', { name: 'Previous travel postcard', exact: true }).click();
  await expect(gallery.getByRole('link', { name: 'Explore Himachal', exact: true })).toBeVisible();
  const requests: string[] = [];
  page.on('request', request => { if (request.method() === 'POST') requests.push(request.url()); });
  const letter = page.locator('.home-letter');
  await letter.getByRole('textbox', { name: 'Your email address', exact: true }).fill('traveller@example.com');
  await letter.getByRole('button', { name: 'Count me in', exact: true }).click();
  await expect(letter.getByRole('status')).toContainText('No email has been sent or saved');
  expect(requests).toEqual([]);
});

test('winter trek cards open their matching seasonal trip details', async ({ page }, info) => {
  const trek = page.locator(info.project.name === 'mobile' ? '.showcase-treks .deck-front' : '.showcase-treks .home-poster-slot').filter({ hasText: 'Kedarkantha Winter Trek' });
  await expect(trek).toHaveCount(1);
  await trek.getByRole('link', { name: 'Explore Kedarkantha Winter Trek', exact: true }).click();
  await expect(page).toHaveURL('/christmas-new-year/kedarkantha-winter-trek');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kedarkantha');
});

test('package poster collections and promotional slides keep working links', async ({ page }, info) => {
  const upcoming = page.locator('.showcase-upcoming');
  const first = upcoming.locator(info.project.name === 'mobile' ? '.deck-front .poster-designed' : '.poster-designed').first();
  await expect(first).toContainText('Andaman');
  await expect(first.getByRole('link', { name: /^Explore / })).toHaveAttribute('href', /\/christmas-new-year\/andaman/);
  await expect(page.locator('.showcase-bestsellers .poster-designed').first()).toContainText('Rajasthan');
  const campaign = page.getByRole('region', { name: 'Explore travel collections', exact: true });
  await expect(campaign.getByRole('link', { name: 'Plan my trip', exact: true })).toHaveAttribute('href', '/customized-trips');
  for (const [label, cta, href] of [
    ['India tour packages', 'View all India packages', '/packages/domestic'],
    ['International tour packages', 'View international packages', '/packages/international'],
  ]) {
    await campaign.getByRole('button', { name: `Show ${label}`, exact: true }).click();
    await expect(campaign.getByRole('link', { name: cta, exact: true })).toHaveAttribute('href', href);
    await expect(campaign.locator('img')).toBeVisible();
  }
});

test('wide posters use identical proportions, correct section order and trek enquiries', async ({ page }) => {
  await expect(page.locator('.custom-collection + .backpacking-campaigns + .showcase-backpacking')).toHaveCount(1);
  await expect(page.locator('.showcase-backpacking + .home-trek-campaign + .showcase-treks')).toHaveCount(1);
  await expect(page.locator('.home-art-treks')).toHaveCount(0);
  const frames = page.locator('[data-wide-poster]');
  await expect(frames).toHaveCount(4);
  const sizes = await frames.evaluateAll(elements => elements.map(el => ({ w: el.getBoundingClientRect().width, h: el.getBoundingClientRect().height })));
  for (const size of sizes) expect(Math.abs(size.w / size.h - 3840 / 764)).toBeLessThan(.01);
  expect(Math.max(...sizes.map(size => size.h)) - Math.min(...sizes.map(size => size.h))).toBeLessThan(1);
  const seasonal = page.locator('[data-panorama-collection="seasonal"]');
  await seasonal.getByRole('button', { name: 'Show tropical campaign', exact: true }).click();
  const tropical = await seasonal.locator('[data-wide-poster]').boundingBox();
  expect(tropical!.height).toBeCloseTo(sizes[0].h, 0);
  const backpacking = page.locator('[data-panorama-collection="backpacking"]');
  await backpacking.getByRole('button', { name: 'Show Andaman backpacking poster', exact: true }).click();
  await expect(backpacking.getByRole('link', { name: 'View itinerary', exact: true })).toHaveAttribute('href', /\/christmas-new-year\/andaman/);
  const treks = page.locator('[data-panorama-collection="treks"]');
  await treks.getByRole('button', { name: 'Show Everest Base Camp poster', exact: true }).click();
  await treks.getByRole('button', { name: 'Enquire about Everest Base Camp', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByLabel('Destination', { exact: false })).toHaveValue('Everest Base Camp');
  await dialog.getByRole('button', { name: 'Close enquiry', exact: true }).click();
});
