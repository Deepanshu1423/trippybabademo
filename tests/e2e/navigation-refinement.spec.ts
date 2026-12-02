import { expect, test } from '@playwright/test';

test('desktop hover menus keep coloured icons and compact complete panels', async ({ page }, info) => {
  test.skip(info.project.name === 'mobile', 'Desktop hover interaction');
  await page.goto('/');
  for (const [label, id] of [['More', 'more'], ['Trending', 'trending'], ['Group Trips', 'group'], ['Customized', 'customized']]) {
    const trigger = page.getByRole('button', { name: `Show ${label} menu`, exact: true });
    await trigger.hover();
    const panel = page.locator(`#nav-panel-${id}`);
    await expect(panel).toBeVisible();
    const metrics = await panel.evaluate(el => ({
      height: el.getBoundingClientRect().height,
      colours: [...el.querySelectorAll('.menu-icon')].map(icon => getComputedStyle(icon).color),
      missingIcons: [...el.querySelectorAll('.menu-icon')].some(icon => !icon.querySelector('svg')),
    }));
    expect(metrics.height).toBeLessThanOrEqual(422);
    expect(metrics.missingIcons).toBe(false);
    expect(new Set(metrics.colours).size).toBeGreaterThanOrEqual(3);
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
  }
});

test('newsletter menu entry points at the existing signup section', async ({ page }, info) => {
  await page.goto('/');
  if (info.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
    await page.getByRole('button', { name: 'Expand More', exact: true }).click();
    await page.getByRole('dialog', { name: 'Mobile navigation' }).getByRole('link', { name: 'Newsletter', exact: true }).click();
  } else {
    await page.getByRole('button', { name: 'Show More menu', exact: true }).hover();
    await page.locator('#nav-panel-more').getByRole('link', { name: /Newsletter/ }).click();
  }
  await expect(page).toHaveURL(/#newsletter$/);
  await expect(page.locator('#newsletter')).toBeVisible();
});
