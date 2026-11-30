import { test, expect } from '@playwright/test';
import { components, componentUrl } from '../../apps/web/src/lib/catalogue.mjs';

const limits = [
  ['total_capacity_teeth', 'Total capacity'],
  ['maximum_sprocket_teeth', 'Largest sprocket'],
  ['minimum_sprocket_teeth', 'Smallest sprocket'],
  ['maximum_front_difference_teeth', 'Front chainring tooth difference'],
];

// Node checks every generated record. Browser coverage exercises each brand
// and known, partially unknown and fully unknown limits on desktop and mobile.
const examples = [
  'shimano-rd-r7000-gs',
  'campagnolo-rd00-re210l',
  'campagnolo-rd17-pob1m',
  'sram-rd-gx-1-b2',
  'microshift-rd-m6205am',
];
for (const id of examples) {
  const component = components.find(part => part.id === id);
  if (!component || component.type !== 'rear-derailleur') throw new Error(`Missing rear derailleur browser fixture: ${id}`);
  test(`${component.model_number} shows all four sourced limits with tooth units`, async ({page}) => {
    await page.goto(componentUrl(component));
    for (const [key, label] of limits) {
      const row = page.locator('dl > div').filter({has:page.getByRole('term').filter({hasText:new RegExp(`^${label}$`)})});
      await expect(row).toHaveCount(1);
      await expect(row.locator('dd')).toHaveText(component.specifications[key] == null ? 'Not yet sourced' : `${component.specifications[key]}T`);
    }
    await expect(page.getByRole('button', {name:'Explain rear derailleur cage codes'})).toHaveCount(1);
  });
}

test('cage help opens with keyboard focus, dismisses with Escape and works on tap', async ({page, isMobile}) => {
  await page.goto('/components/shimano/rd-r7000-gs/');
  const button = page.getByRole('button', {name:'Explain rear derailleur cage codes'});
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
  await page.getByRole('heading', {name:'RD-R7000-GS',level:1}).click();
  await expect(tooltip).not.toBeVisible();
});

test('cage help stays open while hovering the explanation and supports an unsourced cage code', async ({page}) => {
  await page.goto('/components/shimano/rd-6400/');
  const cage = page.locator('dl > div').filter({has:page.getByRole('term').filter({hasText:/^Cage code$/})});
  await expect(cage.locator('dd')).toContainText('Not yet sourced');
  const button = page.getByRole('button', {name:'Explain rear derailleur cage codes'});
  const tooltip = page.getByRole('tooltip');
  await button.hover();
  await expect(tooltip).toBeVisible();
  await tooltip.hover();
  await expect(tooltip).toBeVisible();
  const bounds = await tooltip.boundingBox();
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(page.viewportSize().width);
  await page.getByRole('heading', {name:'RD-6400',level:1}).hover();
  await expect(tooltip).not.toBeVisible();
});

test('front derailleurs do not display rear cassette limits or cage help', async ({page}) => {
  await page.goto('/components/shimano/fd-6600-f/');
  await expect(page.getByRole('heading', {name:'FD-6600-F',level:1})).toBeVisible();
  await expect(page.getByRole('term').filter({hasText:/^Largest sprocket$/})).toHaveCount(0);
  await expect(page.getByRole('button', {name:'Explain rear derailleur cage codes'})).toHaveCount(0);
});

test('front derailleurs show sourced maximum chainring differences in pages, API and comparison', async ({page,request}) => {
  for (const [slug,teeth] of [['fd-r7000-f',16],['fd-m9000-h',18],['fd-m9000-l',18],['fd-m9000-d',18],['fd-6703-f',22]]) {
    const response = await request.get(`/api/v1/components/shimano-${slug}.json`);
    const {data} = await response.json();
    expect(data.specifications.maximum_front_difference_teeth).toBe(teeth);
    await page.goto(`/components/shimano/${slug}/`);
    const row = page.locator('dl > div').filter({has:page.getByRole('term').filter({hasText:/^Maximum front chainring difference$/})});
    await expect(row.locator('dd')).toHaveText(`${teeth}T`);
    await expect(page.getByRole('term').filter({hasText:/^Largest sprocket$/})).toHaveCount(0);
  }
  await page.goto('/compare/?ids=shimano-fd-r7000-f,shimano-fd-m9000-h,shimano-fd-m300');
  const row = page.locator('#comparison-table tbody tr').filter({has:page.getByRole('rowheader',{name:'Maximum front chainring difference',exact:true})});
  await expect(row.locator('td')).toHaveText(['16T','18T','24T (Biopace); 26T (round chainrings)']);
});

test.describe('without JavaScript', () => {
  test.use({javaScriptEnabled:false});
  test('front difference and conditional profile limits remain readable without JavaScript', async ({page}) => {
    await page.goto('/components/shimano/fd-m300/');
    const row = page.locator('dl > div').filter({has:page.getByRole('term').filter({hasText:/^Maximum front chainring difference$/})});
    await expect(row.locator('dd')).toHaveText('24T (Biopace); 26T (round chainrings)');
    await expect(page.getByRole('term').filter({hasText:/^Smallest sprocket$/})).toHaveCount(0);
    await page.goto('/components/shimano/e-304/');
    await expect(row.locator('dd')).toHaveText('Not yet sourced');
  });
  test('rear limits and the shared cage explanation remain readable', async ({page}) => {
    await page.goto('/components/shimano/rd-r7000-gs/');
    await expect(page.getByText('39T', {exact:true})).toBeVisible();
    await expect(page.locator('noscript').getByText(/SS: short cage\. GS: medium cage/)).toBeVisible();
    await expect(page.getByRole('button', {name:'Explain rear derailleur cage codes'})).toHaveCount(0);
  });
});
