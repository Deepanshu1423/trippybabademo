import { test, expect, type Page, type Locator } from '@playwright/test';

async function swipe(page: Page, card: Locator, direction: -1 | 1) {
  await card.scrollIntoViewIfNeeded();
  const rect = await card.boundingBox();
  if (!rect) throw new Error('The front card is not visible');
  const x = rect.x + rect.width / 2;
  const y = rect.y + 105;
  const session = await page.context().newCDPSession(page);
  try {
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let step = 1; step <= 8; step++) {
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + direction * step * 13, y }] });
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  } finally { await session.detach(); }
}

test('phone categories fit one row and both swipe directions advance the front package', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'Touch interactions use the phone viewport.');
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  const ribbon = page.locator('.travel-ribbon');
  await expect(ribbon.locator('a')).toHaveCount(10);
  expect(await ribbon.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
  expect(await ribbon.locator('a').evaluateAll(links => new Set(links.map(link => Math.round(link.getBoundingClientRect().top))).size)).toBe(1);
  const deck = page.locator('.showcase-seasonal .mobile-card-deck');
  await expect(deck).toHaveAttribute('data-active-index', '0');
  const firstTitle = await deck.locator('.deck-front h3').innerText();
  await swipe(page, deck.locator('.deck-front'), -1);
  await expect(deck).toHaveAttribute('data-active-index', '1');
  await expect(deck.locator('.deck-front')).toHaveCount(1);
  await expect(deck.locator('.deck-front h3')).not.toHaveText(firstTitle);
  const secondTitle = await deck.locator('.deck-front h3').innerText();
  await swipe(page, deck.locator('.deck-front'), 1);
  await expect(deck).toHaveAttribute('data-active-index', '2');
  await expect(deck.locator('.deck-front')).toHaveCount(1);
  await expect(deck.locator('.deck-front h3')).not.toHaveText(secondTitle);
  await expect(page).toHaveURL('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  // The underlying cards are decorative until promoted; only one quote action is exposed.
  await expect(deck.getByRole('button', { name: 'Get a Quote', exact: true })).toHaveCount(1);
  await deck.getByRole('button', { name: 'Get a Quote', exact: true }).click();
  await expect(page.locator('.enquiry-dialog')).toBeVisible();
  expect(errors).toEqual([]);
});

test('filtered phone package decks reset and support controls without a swipe', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'The desktop uses its existing grid.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/packages');
  const deck = page.locator('.deck-package');
  await expect(deck).toHaveAttribute('data-total', '9');
  const firstTitle = await deck.locator('.deck-front h3').innerText();
  await deck.getByRole('button', { name: 'Next packages', exact: true }).click();
  await expect(deck).toHaveAttribute('data-active-index', '1');
  await expect(deck.locator('.deck-front h3')).not.toHaveText(firstTitle);
  await page.getByLabel('Sort packages').selectOption('price-asc');
  await expect(deck).toHaveAttribute('data-active-index', '0');
  await expect(deck.locator('.deck-front h3')).toContainText('Rishikesh');
  await deck.locator('.deck-stage').focus();
  await page.keyboard.press('ArrowRight');
  await expect(deck).toHaveAttribute('data-active-index', '1');
  await expect(deck.getByRole('button', { name: /Save .* to wishlist/ })).toHaveCount(1);
});

test('laptop keeps its full category ribbon and package carousels', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Desktop regression coverage.');
  await page.goto('/');
  await expect(page.locator('.mobile-card-deck')).toHaveCount(0);
  await expect(page.locator('.showcase-seasonal .poster-carousel')).toBeVisible();
  await expect(page.locator('.travel-ribbon .ribbon-category > span').first()).toHaveCSS('position', 'static');
  await page.goto('/packages');
  await expect(page.locator('.package-grid .package-card')).toHaveCount(9);
  await expect(page.locator('.mobile-card-deck')).toHaveCount(0);
});
