import { test, expect } from '@playwright/test';
import { mkdir, readFile } from 'node:fs/promises';

const winter = '/christmas-new-year/winter-spiti-trip';
const kashmir = '/packages/kashmir-a-little-piece-of-paradise';
const bali = '/packages/bali-beyond-the-ordinary';

test('package gallery, pricing, batches and downloads retain the chosen trip', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(winter);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Winter Spiti Trip');
  await expect.poll(() => page.locator('.td-hero-photo img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await page.getByRole('button', { name: 'View all trip photos', exact: true }).click();
  const gallery = page.getByRole('dialog', { name: 'Spiti Valley photo gallery', exact: true });
  await expect(gallery).toBeVisible();
  await gallery.getByRole('button', { name: 'Next gallery photo', exact: true }).click();
  await expect(gallery.getByRole('button', { name: 'Select gallery photo 2', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(gallery.getByRole('button', { name: 'Select gallery photo 3', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(gallery).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'View all trip photos', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Share', exact: true }).click();
  await expect(page.getByLabel('Trip link', { exact: true })).toHaveValue(/christmas-new-year\/winter-spiti-trip/);
  await page.getByLabel('Trip link', { exact: true }).press('Escape');
  await expect(page.getByLabel('Trip link', { exact: true })).toHaveCount(0);
  const occupancy = page.getByRole('group', { name: 'Room occupancy', exact: true });
  await occupancy.getByRole('button', { name: 'Double', exact: true }).click();
  await expect(page.locator('.td-price-line > strong')).toHaveText('₹24,500');
  const edition = page.getByRole('group', { name: 'Departure edition', exact: true });
  await edition.getByRole('button', { name: 'Xmas & New Year', exact: true }).click();
  await expect(page.locator('.td-price-line > strong')).toHaveText('₹25,500');
  await expect(page.locator('.td-itinerary-editions').getByRole('button', { name: 'Xmas & New Year', exact: true })).toHaveAttribute('aria-pressed', 'true');
  const batch = page.locator('.td-batch > button:not([disabled])').first();
  await batch.click();
  await expect(batch).toHaveAttribute('aria-expanded', 'true');
  const pdfEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Get PDF', exact: true }).click();
  const pdf = await pdfEvent;
  expect(pdf.suggestedFilename()).toBe('winter-spiti-trip-itinerary.pdf');
  const pdfBytes = await readFile((await pdf.path())!);
  expect(pdfBytes.subarray(0, 8).toString()).toBe('%PDF-1.4');
  expect(pdfBytes.toString()).toContain('25,500');
  const txtEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Itinerary', exact: true }).click();
  expect((await txtEvent).suggestedFilename()).toBe('winter-spiti-trip-itinerary.txt');
  await page.locator('.td-sidebar').getByRole('button', { name: 'Enquire Now', exact: true }).click();
  const enquiry = page.locator('.enquiry-dialog');
  await expect(enquiry).toBeVisible();
  await expect(enquiry.getByLabel('Destination', { exact: false })).toHaveValue(/Winter Spiti Trip.*Double sharing.*Xmas/);
  await enquiry.getByRole('button', { name: 'Close enquiry', exact: true }).click();
  if (info.project.name === 'mobile') {
    await page.locator('.td-mobile-actionbar').getByRole('button', { name: 'Choose travel dates', exact: true }).click();
    await expect(page.locator('.td-price-card')).toBeInViewport();
  }
  expect(errors).toEqual([]);
});

test('detail sections, month filtering and genuine video controls work', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(kashmir);
  await page.getByRole('button', { name: 'View gallery image 2', exact: true }).click();
  await expect(page.locator('.td-hero-photo > .td-route-sketch')).toHaveCount(1);
  await page.getByRole('button', { name: 'Open full trip photo gallery', exact: true }).click();
  await expect(page.locator('.td-gallery-dialog .td-lightbox-photo > .td-route-sketch')).toHaveCount(1);
  await page.getByRole('button', { name: 'Select gallery photo 2', exact: true }).click();
  await page.getByRole('button', { name: 'Close photo gallery', exact: true }).click();
  await expect(page.getByRole('button', { name: 'View gallery image 2', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.td-hero-photo > .td-route-sketch')).toHaveCount(0);
  await page.getByRole('button', { name: 'More departure months', exact: true }).click();
  await page.getByRole('button', { name: 'Filter departures by February', exact: true }).click();
  await expect(page.getByRole('button', { name: 'More departure months', exact: true })).toBeFocused();
  await expect(page.locator('.td-batch')).toHaveCount(1);
  await expect(page.locator('.td-batch')).toContainText('Feb');
  await page.locator('.td-month-tabs').getByRole('button', { name: 'All', exact: true }).click();
  await expect(page.locator('.td-batch')).toHaveCount(6);
  await page.getByRole('button', { name: /DAY 02/ }).click();
  await expect(page.locator('#day-2')).toBeVisible();
  await page.getByRole('button', { name: 'Expand all days', exact: true }).click();
  await expect(page.locator('.td-day-description:visible')).toHaveCount(6);
  await page.getByRole('button', { name: /DAY 03/ }).click();
  await expect(page.locator('#day-3')).not.toBeVisible();
  await expect(page.locator('.td-day-description:visible')).toHaveCount(5);
  await page.getByRole('button', { name: 'Expand all days', exact: true }).click();
  await page.getByRole('button', { name: 'Collapse all days', exact: true }).click();
  await expect(page.locator('.td-day-description:visible')).toHaveCount(0);
  const policy = page.locator('#cancellation');
  await policy.getByRole('button', { name: 'View policy notes', exact: true }).click();
  await expect(policy.getByRole('button', { name: 'View policy notes', exact: true })).toHaveAttribute('aria-expanded', 'true');
  await page.locator('.td-flight-card').first().getByRole('button', { name: 'Request quote', exact: false }).click();
  await expect(page.locator('.enquiry-dialog').getByLabel('Destination', { exact: false })).toHaveValue(/flight quote from Chennai/);
  await page.getByRole('button', { name: 'Close enquiry', exact: true }).click();
  await page.goto(winter);
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.locator('.td-memory-current').click();
  const videoDialog = page.locator('.td-video-dialog');
  await expect(videoDialog).toBeVisible();
  await expect(videoDialog.locator('iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\//);
  await page.keyboard.press('Escape');
  await expect(videoDialog).not.toBeVisible();
  await expect(page.locator('iframe')).toHaveCount(0);
});

test('detail layout matches reference proportions and fits both themes', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Explicit desktop, tablet and phone sizing audit.');
  test.setTimeout(180000);
  await mkdir('artifacts/previews/package-detail', { recursive: true });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    for (const width of [320, 390, 768, 1024, 1598, 1920]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const route of [winter, kashmir, bali]) {
        await page.goto(route);
        await page.evaluate(() => document.fonts.ready);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${theme} ${width}px ${route}`).toBe(true);
        await expect(page.locator('main h1')).toHaveCSS('font-family', /Outfit/);
        await expect(page.locator('main h1')).toHaveCSS('font-weight', '700');
        const dimensions = await page.evaluate(() => {
          const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().toJSON();
          return { gallery: rect('.td-top-gallery'), hero: rect('.td-hero-photo'), main: rect('.td-main-grid'), left: rect('.td-summary'), right: rect('.td-sidebar'), content: rect('.td-main-content') };
        });
        expect(Math.abs(dimensions.gallery.width - dimensions.main.width)).toBeLessThan(1);
        if (width > 1200) {
          expect(dimensions.hero.width / dimensions.gallery.width).toBeGreaterThan(.58);
          expect(dimensions.hero.width / dimensions.gallery.width).toBeLessThan(.61);
          expect(dimensions.hero.width / dimensions.hero.height).toBeGreaterThan(1.95);
          expect(dimensions.hero.width / dimensions.hero.height).toBeLessThan(2.05);
          expect(dimensions.right.width / dimensions.main.width).toBeGreaterThan(.31);
          expect(dimensions.right.width / dimensions.main.width).toBeLessThan(.34);
          expect(dimensions.right.left - dimensions.left.right).toBeGreaterThanOrEqual(20);
          expect(dimensions.right.left - dimensions.left.right).toBeLessThanOrEqual(28);
        }
        if (width <= 900) {
          expect(dimensions.right.top).toBeGreaterThan(dimensions.left.bottom);
          expect(dimensions.content.top).toBeGreaterThan(dimensions.right.bottom);
        }
        if (route === winter && [390, 1598].includes(width)) {
          await page.locator('.td-top-gallery img').evaluateAll(images => Promise.all(images.map(async image => { const img = image as HTMLImageElement; img.loading = 'eager'; await img.decode(); })));
          await page.screenshot({ path: `artifacts/previews/package-detail/${theme}-${width}-gallery.png` });
          await page.locator('.td-summary').scrollIntoViewIfNeeded();
          await page.screenshot({ path: `artifacts/previews/package-detail/${theme}-${width}-pricing.png` });
          await page.locator('.td-section-nav').getByRole('link', { name: 'Itinerary', exact: true }).click();
          await page.screenshot({ path: `artifacts/previews/package-detail/${theme}-${width}-itinerary.png` });
          if (width > 900) {
            const sidebar = await page.locator('.td-sidebar').boundingBox();
            const header = await page.locator('.site-header').boundingBox();
            expect(sidebar!.y).toBeGreaterThanOrEqual(header!.height);
            expect(sidebar!.y).toBeLessThan(header!.height + 20);
          }
        }
      }
    }
  }
  expect(errors).toEqual([]);
});
