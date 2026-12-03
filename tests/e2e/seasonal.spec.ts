import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { holidayTrips } from '../../src/features/packages/data/seasonal';

test('festive navigation, banners, snowfall and trip filters work', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  if (info.project.name === 'mobile') await page.getByRole('button', { name: 'Open navigation' }).click();
  const seasonalLink = page.getByRole('link', { name: 'Xmas & New Year', exact: true }).filter({ visible: true });
  await expect(seasonalLink).toHaveAttribute('href', '/christmas-new-year');
  expect(await seasonalLink.evaluate(el => getComputedStyle(el, '::before').animationName)).toBe('seasonal-border-shine');
  await seasonalLink.click();
  await expect(page).toHaveURL('/christmas-new-year');
  await expect(page.locator('.seasonal-snowfall')).toHaveAttribute('data-active', 'true');
  const snowFrame = () => page.locator('.seasonal-snowfall').evaluate((canvas: HTMLCanvasElement) => {
    const data = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height).data;
    let hash = 0; for (let i = 3; i < data.length; i += 4) hash += data[i] * (i % 7919);
    return hash;
  });
  await expect.poll(snowFrame).toBeGreaterThan(0);
  const initialSnow = await snowFrame();
  await expect.poll(snowFrame).not.toBe(initialSnow);
  await page.getByRole('button', { name: 'Pause snowfall', exact: true }).click();
  await expect(page.locator('.seasonal-snowfall')).toHaveAttribute('data-active', 'false');
  await page.getByRole('button', { name: 'Start snowfall', exact: true }).click();
  await expect(page.locator('.seasonal-snowfall')).toHaveAttribute('data-active', 'true');
  await page.getByRole('button', { name: 'Show festive banner 2', exact: true }).click();
  await expect(page.locator('.seasonal-hero img')).toHaveAttribute('alt', /Winter backpacking/);
  await expect(page.getByRole('button', { name: 'Play festive banners' })).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(page.getByRole('button', { name: 'Play festive banners' })).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.seasonal-snowfall')).toHaveAttribute('data-active', 'false');
  const first = page.getByRole('region', { name: 'festive adventures', exact: true });
  await page.getByRole('tab', { name: 'North East', exact: true }).click();
  await expect(first.locator('.seasonal-poster')).toHaveCount(2);
  await expect(first).toContainText('Meghalaya');
  await page.getByRole('tab', { name: 'South India', exact: true }).click();
  await expect(first).toContainText('Kerala');
  await page.getByRole('tablist', { name: 'Festive trip categories' }).getByRole('tab', { name: 'Treks', exact: true }).click();
  await expect(first.locator('.seasonal-poster')).toHaveCount(4);
  await expect(first).toContainText('Kedarkantha');
  await page.getByRole('tablist', { name: 'Festive trip categories' }).getByRole('tab', { name: 'International', exact: true }).click();
  await expect(first.locator('.seasonal-poster')).toHaveCount(5);
  await expect(first).toContainText('Bali');
  await page.getByRole('tablist', { name: 'Festive trip categories' }).getByRole('tab', { name: 'Backpacking', exact: true }).click();
  await page.getByRole('tab', { name: 'North India', exact: true }).click();
  await page.getByRole('button', { name: 'Next festive adventures', exact: true }).click();
  await expect.poll(() => first.locator('.seasonal-card-track').evaluate(el => el.scrollLeft)).toBeGreaterThan(100);
  const positions = first.locator('.seasonal-dots button');
  await positions.last().click();
  await expect(positions.last()).toHaveAttribute('aria-pressed', 'true');
  const track = first.locator('.seasonal-card-track');
  expect(await track.evaluate(el => el.scrollWidth - el.clientWidth - el.scrollLeft)).toBeLessThan(2);
  const positionBeforeSnowToggle = await track.evaluate(el => el.scrollLeft);
  await page.getByRole('button', { name: 'Start snowfall', exact: true }).click();
  await expect.poll(() => track.evaluate(el => el.scrollLeft)).toBe(positionBeforeSnowToggle);
  await page.getByRole('button', { name: 'Pause snowfall', exact: true }).click();
  await expect.poll(() => track.evaluate(el => el.scrollLeft)).toBe(positionBeforeSnowToggle);
  await page.getByRole('button', { name: 'Next festive adventures', exact: true }).click();
  await expect.poll(() => track.evaluate(el => el.scrollLeft)).toBe(0);
  await first.locator('.seasonal-poster').first().hover();
  await first.getByRole('button', { name: `Enquire about ${holidayTrips[0].trip.title}`, exact: true }).click();
  await expect(page.locator('.enquiry-dialog').getByLabel('Destination', { exact: false })).toHaveValue(/Himachal Backpacking/);
  await page.getByRole('button', { name: 'Close enquiry' }).click();
  expect(errors).toEqual([]);
});

test('explorer, FAQ, newsletter and saved festive details work', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/christmas-new-year');
  await expect(page.locator('.seasonal-explorer')).toContainText('Uttarakhand Explorer Edition');
  await page.getByRole('button', { name: 'Next explorer edition' }).click();
  await expect(page.locator('.seasonal-explorer')).toContainText('Himachal Explorer Edition');
  const question = page.getByRole('button', { name: 'Where can I travel for Christmas and New Year?' });
  await question.click();
  await expect(question).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#seasonal-faq-answer-0')).toBeVisible();
  await page.getByRole('button', { name: 'View more questions', exact: true }).click();
  await expect(page.getByRole('button', { name: 'What payment options are available?' })).toBeVisible();
  await page.getByLabel('Your email address', { exact: true }).fill('festive@example.com');
  await page.locator('.seasonal-newsletter').getByRole('button', { name: 'Subscribe', exact: true }).click();
  await expect(page.locator('#seasonal-newsletter-status')).toContainText('Demo subscription complete');
  const trip = holidayTrips[0].trip;
  await page.goto(`/christmas-new-year/${trip.slug}`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(trip.title);
  await page.getByRole('button', { name: 'Save trip', exact: true }).click();
  await page.goto('/wishlist');
  await expect(page.locator('.package-card')).toHaveCount(1);
  await expect(page.locator(`.package-card a[href="/christmas-new-year/${trip.slug}"]`).first()).toBeVisible();
});

test('featured collections use full-width cards and customized pagination', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/christmas-new-year');
  const booked = page.getByRole('region', { name: 'most booked trips', exact: true });
  const launches = page.getByRole('region', { name: 'new launches', exact: true });
  const custom = page.getByRole('region', { name: 'Customized Tours', exact: true });
  const titles = await booked.locator('.seasonal-poster h3').allTextContents();
  expect(titles.slice(0, 4)).toEqual([
    'Himachal Backpacking Trip to Manali Kasol Jibhi', 'Himachal Backpacking Trip - Mcleodganj Triund Bir',
    'Winter Spiti Trip', 'Uttarakhand Backpacking Auli Chopta Rishikesh',
  ]);
  const widths = info.project.name === 'desktop' ? [768, 1024, 1440, 1600, 1920] : [320, 390];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 1000 });
    for (const section of [booked, launches, custom]) {
      const layout = await section.evaluate(el => {
        const heading = el.querySelector('.seasonal-section-heading')!.getBoundingClientRect();
        const track = el.querySelector('.seasonal-card-track,.seasonal-destination-track')!.getBoundingClientRect();
        const outer = document.querySelector('.seasonal-picker')!.getBoundingClientRect();
        const tabs = el.querySelector('[role="tablist"]')!.getBoundingClientRect();
        const poster = el.querySelector('.seasonal-poster,.seasonal-destination>div')!.getBoundingClientRect();
        const arrow = el.querySelector('.seasonal-heading-actions button')?.getBoundingClientRect();
        return { heading: heading.toJSON(), track: track.toJSON(), outer: outer.toJSON(), tabs: tabs.toJSON(), poster: poster.toJSON(), arrow: arrow?.toJSON() };
      });
      expect(Math.abs(layout.track.width - layout.outer.width)).toBeLessThan(1);
      expect(Math.abs(layout.heading.width - layout.track.width)).toBeLessThan(1);
      expect(layout.track.top).toBeGreaterThan(layout.heading.bottom);
      if (width > 1200) {
        expect(Math.abs((layout.tabs.left + layout.tabs.right) / 2 - (layout.track.left + layout.track.right) / 2)).toBeLessThan(1);
        expect(layout.poster.width).toBeCloseTo((layout.track.width - 72) / 4, 0);
        expect(layout.poster.width / layout.poster.height).toBeCloseTo(section === custom ? 4 / 5 : 754 / 980, 2);
      }
      if (layout.arrow) expect(layout.arrow.bottom).toBeLessThanOrEqual(layout.heading.bottom + 1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await expect(launches.locator('.seasonal-poster')).toHaveCount(3);
  await expect(launches.locator('.seasonal-poster img').first()).toHaveAttribute('src', /poster-meghalaya-offbeat/);
  if (info.project.name === 'desktop') await expect(launches.getByRole('button', { name: 'Next new launches', exact: true })).toHaveCount(0);
  await custom.locator('.seasonal-dots button').last().click();
  await expect.poll(() => custom.locator('.seasonal-destination-track').evaluate(el => el.scrollWidth - el.clientWidth - el.scrollLeft)).toBeLessThan(2);
  await custom.getByRole('tab', { name: 'International', exact: true }).click();
  await expect.poll(() => custom.locator('.seasonal-destination-track').evaluate(el => el.scrollLeft)).toBe(0);
  await expect(custom.locator('.seasonal-destination').first()).toHaveAttribute('href', '/destinations/bali');
  await custom.getByRole('tab', { name: 'India', exact: true }).click();
  await expect(custom.locator('.seasonal-destination').first()).toHaveAttribute('href', '/destinations/himachal');
  const brochure = page.getByRole('region', { name: 'Customized tour collections', exact: true });
  await brochure.getByRole('button', { name: 'Show customized tour banner 2', exact: true }).click();
  await expect(brochure.locator('img')).toHaveAttribute('src', /banner-india/);
  await expect(brochure.getByRole('link', { name: 'View all packages', exact: true })).toHaveAttribute('href', '/customized-trips');
});

test('seasonal page fits phone, tablet and desktop in both themes with clear local imagery', async ({ page, request }, info) => {
  test.skip(info.project.name !== 'desktop', 'Explicitly covers all responsive widths.');
  test.setTimeout(150000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await mkdir('artifacts/previews/seasonal', { recursive: true });
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('/christmas-new-year');
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('body')).toHaveCSS('font-family', /Outfit/i);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${theme} ${width}px`).toBe(true);
      await expect.poll(() => page.locator('.seasonal-hero img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth >= img.clientWidth && img.naturalHeight >= img.clientHeight)).toBe(true);
      if ([390, 1440].includes(width)) {
        await page.screenshot({ path: `artifacts/previews/seasonal/${theme}-${width}-hero.png` });
        await page.locator('.seasonal-memories').scrollIntoViewIfNeeded();
        await page.locator('.seasonal-explorer').scrollIntoViewIfNeeded();
        await page.screenshot({ path: `artifacts/previews/seasonal/${theme}-${width}-explorer.png` });
      }
    }
  }
  for (const { trip, artwork } of holidayTrips) {
    expect((await request.get(`/christmas-new-year/${trip.slug}`)).status()).toBe(200);
    expect((await request.get(artwork)).status()).toBe(200);
  }
  expect((await request.get('/christmas-new-year/no-such-trip')).status()).toBe(404);
  expect(errors).toEqual([]);
});
