import { test, expect } from '@playwright/test';
test('cage help opens with keyboard focus, dismisses with Escape and works on tap', async ({
  page,
  isMobile,
}) => {
  await page.goto('/components/shimano/rd-r7000-gs/');
  const button = page.getByRole('button', { name: 'Explain rear derailleur cage codes' });
  const tooltip = page.getByRole('tooltip');
  await expect(tooltip).not.toBeVisible();
  await button.focus();
  await expect(tooltip).toBeVisible();
  await expect(button).toHaveAccessibleDescription(/SS: short cage.*GS: medium cage.*LS\/SGS: long cage/);
  await expect(tooltip).toContainText('check the model’s published capacity and sprocket limits');
  await button.press('Escape');
  await expect(tooltip).not.toBeVisible();
  if (isMobile) await button.tap();
  else await button.click();
  await expect(tooltip).toBeVisible();
  const bounds = await tooltip.boundingBox();
  expect(bounds.x).toBeGreaterThanOrEqual(0);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(page.viewportSize().width);
  await page.getByRole('heading', { name: 'RD-R7000-GS', level: 1 }).click();
  await expect(tooltip).not.toBeVisible();
});

test('cage help stays open while hovering the explanation', async ({ page }) => {
  await page.goto('/components/shimano/rd-6400/');
  const button = page.getByRole('button', { name: 'Explain rear derailleur cage codes' });
  const tooltip = page.getByRole('tooltip');
  await button.hover();
  await expect(tooltip).toBeVisible();
  await tooltip.hover();
  await expect(tooltip).toBeVisible();
  const bounds = await tooltip.boundingBox();
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(page.viewportSize().width);
  await page.getByRole('heading', { name: 'RD-6400', level: 1 }).hover();
  await expect(tooltip).not.toBeVisible();
});

test('front derailleurs do not display rear cassette limits or cage help', async ({ page }) => {
  await page.goto('/components/shimano/fd-6600-f/');
  await expect(page.getByRole('heading', { name: 'FD-6600-F', level: 1 })).toBeVisible();
  await expect(page.getByRole('term').filter({ hasText: /^Largest sprocket$/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Explain rear derailleur cage codes' })).toHaveCount(0);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the shared cage explanation remains readable', async ({ page }) => {
    await page.goto('/components/shimano/rd-r7000-gs/');
    await expect(page.locator('noscript').getByText(/SS: short cage\. GS: medium cage/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Explain rear derailleur cage codes' })).toHaveCount(0);
  });
});
