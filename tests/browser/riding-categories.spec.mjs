import { test, expect } from '@playwright/test';

test('manufacturer category filters update immediately and survive reloads', async ({ page }) => {
  await page.goto('/manufacturers/shimano/?category=mtb');
  const category = page.getByRole('combobox', { name: 'Riding category' });
  const cards = page.locator('[data-groupset-category]:visible');
  await expect(page.getByRole('button', { name: 'Filter groupsets', exact: true })).toHaveCount(0);
  await expect(category).toHaveValue('mtb');
  await expect
    .poll(() =>
      cards.evaluateAll(
        (nodes) => nodes.length > 0 && nodes.every((node) => node.dataset.groupsetCategory === 'mtb'),
      ),
    )
    .toBe(true);
  const years = (
    await cards
      .locator('p')
      .filter({ hasText: /^Start year: / })
      .allTextContents()
  ).map((label) => Number(label.replace('Start year: ', '')));
  expect(years).toEqual([...years].sort((a, b) => a - b));
  await category.selectOption('road');
  await expect(page).toHaveURL(/category=road$/);
  await expect
    .poll(() =>
      cards.evaluateAll(
        (nodes) => nodes.length > 0 && nodes.every((node) => node.dataset.groupsetCategory === 'road'),
      ),
    )
    .toBe(true);
  await page.reload();
  await expect(category).toHaveValue('road');
  await expect
    .poll(() =>
      cards.evaluateAll(
        (nodes) => nodes.length > 0 && nodes.every((node) => node.dataset.groupsetCategory === 'road'),
      ),
    )
    .toBe(true);
  await category.selectOption('');
  await expect(page).not.toHaveURL(/category=/);
  await expect(page.locator('[data-groupset-category][hidden]')).toHaveCount(0);
});

test('component filters clear incompatible groups and reset after an empty search', async ({ page }) => {
  await page.goto('/catalogue/?category=mtb&type=rear-derailleur&groupset=shimano-deore-xt-m737');
  const category = page.getByRole('combobox', { name: 'Riding category' });
  const groupset = page.getByRole('combobox', { name: 'Groupset', exact: true });
  await expect(category).toBeEnabled();
  await expect(groupset).toHaveValue('shimano-deore-xt-m737');
  await category.selectOption('gravel');
  await expect(groupset).toHaveValue('');
  await expect(page.locator('#groupset option[value="shimano-deore-xt-m737"]')).toBeDisabled();
  await expect(page).not.toHaveURL(/groupset=/);
  await page.getByLabel('Search components').fill('no such component');
  await expect(page.getByRole('heading', { name: 'No components found' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(category).toHaveValue('');
  await expect(page.getByLabel('Search components')).toHaveValue('');
  await expect(page.getByRole('heading', { name: 'No components found' })).toBeHidden();
});

test('manufacturer pages remain usable without JavaScript in both themes', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark']) {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      colorScheme,
      viewport: { width: 390, height: 844 },
    });
    try {
      const page = await context.newPage();
      await page.goto('http://127.0.0.1:8787/manufacturers/shimano/?category=mtb');
      await expect(page.locator('noscript p')).toContainText('All groupsets are listed above.');
      await expect(page.locator('noscript p')).toBeVisible();
      await expect(page.locator('[data-groupset-category][hidden]')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const link = page.locator('[data-groupset-category]').first();
      const href = await link.getAttribute('href');
      await link.click();
      await expect(page).toHaveURL(new URL(href, 'http://127.0.0.1:8787').href);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    } finally {
      await context.close();
    }
  }
});
