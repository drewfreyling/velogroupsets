import { test, expect } from '@playwright/test';

const ids = ['shimano-rd-r7000-gs', 'shimano-rd-r8000-gs'];
const address = (selected) => '/compare/?' + new URLSearchParams({ ids: selected.join(',') });
const row = (page, label) =>
  page
    .locator('#comparison-table tbody tr')
    .filter({ has: page.getByRole('rowheader', { name: label, exact: true }) });

// Synthetic API payloads exercise formatting and difference controls without
// asserting manufacturer facts or making unknown catalogue weights permanent.
async function mockComparisonComponents(page, patches) {
  for (const [id, patch] of Object.entries(patches)) {
    await page.route(`**/api/v1/components/${id}.json`, async (route) => {
      const response = await route.fetch();
      const body = await response.json();
      patch(body.data);
      await route.fulfill({ response, json: body });
    });
  }
}

test('sharing is a compact action beside clear and copies the selected URL without showing a URL field', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (value) => {
          window.__comparisonCopied = value;
        },
      },
    }),
  );
  await page.goto(address(ids));
  const actions = page.getByRole('group', { name: 'Comparison actions', exact: true });
  const copy = actions.getByRole('button', { name: 'Copy comparison link', exact: true });
  const clear = actions.getByRole('button', { name: 'Clear comparison', exact: true });
  await expect(copy).toBeVisible();
  await expect(clear).toBeVisible();
  await expect(page.getByLabel('Comparison link', { exact: true })).toBeHidden();
  await copy.click();
  await expect.poll(() => page.evaluate(() => window.__comparisonCopied)).toBe(page.url());
  await expect(page.locator('#comparison-copy-status')).toHaveText('Comparison link copied.');
  await expect(page.getByLabel('Comparison link', { exact: true })).toBeHidden();
  await clear.click();
  await expect(copy).toBeHidden();
  await expect(clear).toBeHidden();
  await expect(page.locator('#comparison-copy-status')).toBeHidden();
  await expect(page.getByLabel('Comparison link', { exact: true })).toBeHidden();
});

test('saved comparisons focus search after the catalogue arrives and allow typing without a click', async ({
  page,
}) => {
  await page.addInitScript(
    (selected) => localStorage.setItem('velogroupsets-comparison', JSON.stringify(selected)),
    ids,
  );
  let release;
  const catalogue = new Promise((resolve) => {
    release = resolve;
  });
  await page.route('**/search-index.json', async (route) => {
    await catalogue;
    await route.continue();
  });
  try {
    await page.goto('/compare/');
    const query = page.getByLabel('Find components to compare');
    await expect(query).toBeHidden();
    release();
    await expect(query).toBeFocused();
    await page.keyboard.type('CS-R7000');
    await expect(page.locator('#comparison-results a[href="/components/shimano/cs-r7000/"]')).toBeVisible();
    await expect(page.locator('#comparison-status')).toHaveText('2 of 4 components selected. 2 loaded.');
    await expect(query).toHaveValue('CS-R7000');
    await page.locator('#comparison-picker > summary').click();
    await expect(query).toBeHidden();
  } finally {
    release();
  }
});

test('select from catalogue, component and groupset pages, then compare and retain selection', async ({
  page,
}) => {
  await page.goto('/catalogue/?q=RD-R7000-GS');
  await page.getByRole('button', { name: 'Add RD-R7000-GS to comparison', exact: true }).click();
  await expect(page.getByRole('complementary', { name: 'Comparison selection' })).toContainText('1 of 4');
  await page.goto('/components/shimano/rd-r8000-gs/');
  await page.getByRole('button', { name: 'Add RD-R8000-GS to comparison', exact: true }).click();
  await page.goto('/groupsets/shimano/105-r7000/');
  await expect(
    page.getByRole('button', { name: 'Remove RD-R7000-GS from comparison', exact: true }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Compare selected components', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Compare components', exact: true })).toBeVisible();
  await expect(page.getByLabel('Find components to compare')).toBeFocused();
  await expect(
    page.locator('#comparison-table thead').getByRole('link', { name: 'RD-R7000-GS', exact: true }),
  ).toHaveAttribute('href', '/components/shimano/rd-r7000-gs/');
  await page.reload();
  await expect(page.getByLabel('Find components to compare')).toBeFocused();
  await expect(page.locator('#comparison-status')).toHaveText('2 of 4 components selected. 2 loaded.');
  await page.getByRole('button', { name: 'Remove RD-R7000-GS from comparison', exact: true }).click();
  await expect(page.locator('#comparison-status')).toContainText('1 of 4');
  expect(new URL(page.url()).searchParams.get('ids')).toBe(ids[1]);
  await page.getByRole('button', { name: 'Clear comparison', exact: true }).click();
  await expect(page.locator('#comparison-table')).toBeHidden();
  await expect(page.getByLabel('Find components to compare')).toBeFocused();
});

test('picker searches model aliases, filters by type and prevents duplicate selections', async ({ page }) => {
  await page.goto('/compare/');
  await expect(page.getByLabel('Find components to compare')).toBeFocused();
  await page.keyboard.type('RD-R7000-GS');
  await expect(page.locator('#comparison-results > li')).toHaveCount(1);
  await page.getByLabel('Component type', { exact: true }).selectOption('cassette');
  await expect(page.locator('#comparison-results > li')).toHaveCount(0);
  await page.getByLabel('Component type', { exact: true }).selectOption('rear-derailleur');
  await page.getByRole('button', { name: 'Add RD-R7000-GS to comparison', exact: true }).click();
  await expect(page.locator('#comparison-results > li')).toHaveCount(0);
  await expect(page.locator('#comparison-chosen > li')).toHaveCount(1);
  await page.getByLabel('Find components to compare').fill('zz-no-such-component');
  await expect(page.locator('#comparison-search-status')).toContainText('No components match');
  await page.getByLabel('Component type', { exact: true }).selectOption('shifters');
  await page.getByLabel('Find components to compare').fill('ST-R7000-R');
  await expect(page.locator('#comparison-results > li')).toHaveCount(1);
  await expect(page.locator('#comparison-results > li')).toContainText('ST-R7000');
});

test('differences retain weight configurations, unknowns, source links and units', async ({ page }) => {
  await page.goto(address(ids));
  await expect(row(page, 'Component type')).toBeVisible();
  await page.getByLabel('Show only differences').check();
  await expect(row(page, 'Component type')).toBeHidden();
  await expect(row(page, 'Weight configuration and source notes')).toBeVisible();
  await expect(row(page, 'Technical specification')).toBeVisible();
  const link = row(page, 'Technical specification').locator('a').first();
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAccessibleName(/\(opens in new tab\)$/);
  await row(page, 'Source references').locator('summary').first().click();
  await expect(row(page, 'Source references').locator('a').first()).toBeVisible();
  await mockComparisonComponents(page, {
    'shimano-fc-r7000': (data) => {
      data.weight_g = 650;
      data.specifications.crank_length_mm = 171;
      data.specifications.bolt_circle_diameter_mm = 111;
      delete data.specifications.bolt_circle_diameters_mm;
      delete data.specifications.chainring_mount;
    },
    'shimano-fc-m950': (data) => {
      data.weight_g = null;
    },
  });
  await page.goto(address(['shimano-fc-r7000', 'shimano-fc-m950']));
  await expect(row(page, 'Weight')).toContainText('Not yet sourced');
  await expect(row(page, 'Crank length')).toContainText('171 mm');
  await expect(row(page, 'BCD / chainring mount')).toContainText('111 mm');
});

test('caliper comparison uses one slot per model and keeps separate position references', async ({
  page,
}) => {
  const positioned = (rear) => (data) => {
    data.weight_g = null;
    data.position_weights = {
      front: { weight_g: 101, weight_description: 'Synthetic front reference', sources: [] },
      rear: { weight_g: rear, weight_description: 'Synthetic rear reference', sources: [] },
    };
  };
  await mockComparisonComponents(page, {
    'shimano-br-r8000': positioned(102),
    'shimano-br-r8100': positioned(103),
    'shimano-br-r7000': (data) => {
      data.weight_g = 250;
      delete data.position_weights;
    },
  });
  await page.goto('/catalogue/?q=BR-R8000');
  await expect(page.getByRole('button', { name: 'Add BR-R8000 to comparison', exact: true })).toHaveCount(1);
  await page.getByRole('button', { name: 'Add BR-R8000 to comparison', exact: true }).click();
  await expect(page.getByRole('complementary', { name: 'Comparison selection' })).toContainText('1 of 4');
  await page.goto(address(['shimano-br-r8000', 'shimano-br-r8100']));
  await expect(page.locator('#comparison-status')).toHaveText('2 of 4 components selected. 2 loaded.');
  await expect(row(page, 'Front caliper weight').locator('td')).toHaveText(['101 g', '101 g']);
  await expect(row(page, 'Rear caliper weight').locator('td')).toHaveText(['102 g', '103 g']);
  await expect(row(page, 'Weight').locator('td')).toHaveText([
    'Front and rear listed separately',
    'Front and rear listed separately',
  ]);
  await page.getByLabel('Show only differences').check();
  await expect(row(page, 'Front caliper weight')).toBeHidden();
  await expect(row(page, 'Rear caliper weight')).toBeVisible();
  await expect(row(page, 'Front caliper reference')).toBeVisible();
  await expect(row(page, 'Rear caliper reference')).toBeVisible();
  await row(page, 'Source references').locator('summary').first().click();
  await expect(row(page, 'Source references').locator('a').first()).toHaveAccessibleName(/opens in new tab/);
  await page.goto(address(['shimano-br-r8000', 'shimano-br-r7000']));
  await expect(row(page, 'Weight').locator('td')).toHaveText(['Front and rear listed separately', '250 g']);
  await expect(row(page, 'Front caliper weight').locator('td')).toHaveText(['101 g', 'Not yet sourced']);
  await expect(row(page, 'Rear caliper weight').locator('td')).toHaveText(['102 g', 'Not yet sourced']);
});

test('shared URLs discard unavailable IDs, deduplicate and limit the comparison to four', async ({
  page,
}) => {
  const selected = [
    ...ids,
    ids[0],
    'not-a-real-component',
    'shimano-fc-r7000',
    'shimano-fc-m950',
    'shimano-g-520',
  ];
  await page.goto(address(selected));
  await expect(page.locator('#comparison-status')).toHaveText('4 of 4 components selected. 4 loaded.');
  expect(new URL(page.url()).searchParams.get('ids').split(',')).toEqual([
    ...ids,
    'shimano-fc-r7000',
    'shimano-fc-m950',
  ]);
  await expect(page.locator('#comparison-notice')).toContainText('unavailable');
  await expect(page.getByLabel('Find components to compare')).toBeFocused();
  await page.getByLabel('Find components to compare').fill('CS-R7000');
  await expect(page.locator('#comparison-results button').first()).toBeDisabled();
  await expect(page.locator('#comparison-mixed-types')).toBeVisible();
  const shared = await page.getByLabel('Comparison link', { exact: true }).inputValue();
  await page.evaluate(() => localStorage.clear());
  await page.goto(shared);
  await expect(page.locator('#comparison-table thead th')).toHaveCount(5);
});

test('comparison works with blocked storage and clipboard and keeps table scrolling inside the viewport', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError');
      },
    });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: () => Promise.reject(new Error('Denied')) },
    });
  });
  await page.goto(address([ids[0]]));
  await expect(page.getByLabel('Find components to compare')).toBeFocused();
  await page.getByLabel('Find components to compare').fill('RD-R8000-GS');
  await page.getByRole('button', { name: 'Add RD-R8000-GS to comparison', exact: true }).click();
  await expect(page.locator('#comparison-status')).toHaveText('2 of 4 components selected. 2 loaded.');
  await expect(page.getByLabel('Comparison link', { exact: true })).toBeHidden();
  await page.getByRole('button', { name: 'Copy comparison link', exact: true }).click();
  await expect(page.getByLabel('Comparison link', { exact: true })).toBeFocused();
  await expect(page.locator('#comparison-copy-status')).toContainText('Select and copy');
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.getByRole('button', { name: 'Dark mode', exact: true }).click();
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(11, 21, 20)');
});

test('failed catalogue and component requests offer a working retry', async ({ page }) => {
  let indexFails = true,
    detailFails = true;
  await page.route('**/search-index.json', (route) =>
    indexFails ? route.fulfill({ status: 503, body: 'Unavailable' }) : route.continue(),
  );
  await page.route(`**/api/v1/components/${ids[0]}.json`, (route) =>
    detailFails ? route.fulfill({ status: 503, body: 'Unavailable' }) : route.continue(),
  );
  await page.goto(address(ids));
  await expect(page.getByRole('alert')).toContainText('Could not load the component catalogue');
  indexFails = false;
  await page.getByRole('button', { name: 'Try again', exact: true }).click();
  await expect(page.getByLabel('Find components to compare')).toBeFocused();
  await expect(page.getByRole('alert')).toContainText('RD-R7000-GS');
  await expect(page.locator('#comparison-status')).toContainText('1 loaded');
  detailFails = false;
  await page.getByRole('button', { name: 'Try again', exact: true }).click();
  await expect(page.getByRole('alert')).toBeHidden();
  await expect(page.locator('#comparison-status')).toHaveText('2 of 4 components selected. 2 loaded.');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('comparison explains the requirement and catalogue links remain usable', async ({ page }) => {
    await page.goto('/compare/');
    await expect(
      page.getByText('Enable JavaScript to select and compare components.', { exact: false }),
    ).toBeVisible();
    await page.getByRole('link', { name: 'browse the component catalogue', exact: true }).click();
    await expect(page.locator('[data-compare-id]:visible')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'RD-R7000-GS', exact: true })).toBeVisible();
  });
});
