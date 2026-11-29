import {test, expect} from '@playwright/test';

const detailRow = (page, label) => page.locator('dl > div').filter({
  has: page.getByRole('term').filter({hasText: new RegExp(`^${label}$`)}),
});

test('Claris R2000 calipers are browsable as one complete pair with an unknown weight', async ({page, request}) => {
  await page.goto('/groupsets/shimano/claris-r2000/');
  await page.getByRole('link', {name:'BR-R2000', exact:true}).click();
  await expect(page).toHaveURL(/\/components\/shimano\/br-r2000\/$/);
  await expect(detailRow(page, 'Weight').locator('dd > span')).toHaveText('Not yet sourced');
  await expect(detailRow(page, 'Weight basis')).toContainText('Front and rear pair');
  const {data} = await (await request.get('/api/v1/components/shimano-br-r2000.json')).json();
  expect(data).toMatchObject({model_number:'BR-R2000', weight_g:null, groupset_ids:['shimano-claris-r2000'], specifications:{weight_basis:'Pair'}});
  await page.goto('/catalogue/?groupset=shimano-claris-r2000&type=brake-calipers');
  await expect(page.locator('#result-count')).toHaveText('1 component');
  await expect(page.getByRole('link', {name:'BR-R2000', exact:true})).toHaveAttribute('href','/components/shimano/br-r2000/');
});

test('calipers filter by groupset and retain a published pair total', async ({page, request}) => {
  await page.goto('/catalogue/?groupset=shimano-105-r7000&type=brake-calipers');
  await expect(page.locator('#type')).toHaveValue('brake-calipers');
  await expect(page.locator('#result-count')).toHaveText('4 components');
  await page.getByRole('link', {name:'BR-R7000', exact:true}).click();
  await expect(page.getByRole('heading', {name:'BR-R7000', exact:true, level:1})).toBeVisible();
  await expect(detailRow(page, 'Weight').locator('dd > span')).toHaveText('379 g');
  await expect(detailRow(page, 'Weight basis')).toContainText('Front and rear pair');
  await expect(detailRow(page, 'Weight basis')).toContainText('Includes brake pads and mounting bolts.');
  const index = await (await request.get('/search-index.json')).json();
  expect(index.find(c=>c.id==='shimano-br-r7000')).toMatchObject({weight_g:379, weight_basis:'Pair'});
});

test('one caliper model retains independently sourced front and rear weights', async ({page, request}) => {
  await page.goto('/groupsets/shimano/ultegra-r8000/');
  const links = page.getByRole('link', {name:'BR-R8000', exact:true});
  await expect(links).toHaveCount(1);
  await expect(links).toHaveAttribute('href', '/components/shimano/br-r8000/');
  await links.click();
  await expect(page.getByRole('heading', {name:'BR-R8000', exact:true, level:1})).toBeVisible();
  for (const [position, grams] of [['Front',182], ['Rear',178]]) {
    const reference = page.getByRole('region', {name:`${position} caliper weight`});
    await expect(reference.getByRole('heading')).toHaveText(`${position}: ${grams} g`);
    await expect(reference).toContainText('mounting bolts included');
    await expect(reference.getByRole('link').first()).toHaveAccessibleName(/opens in new tab/);
  }
  await expect(detailRow(page, 'Weight basis')).toContainText('Front and rear listed separately');
  const {data} = await (await request.get('/api/v1/components/shimano-br-r8000.json')).json();
  expect(data).toMatchObject({model_number:'BR-R8000',weight_g:null,specifications:{weight_basis:'Pair'},
    position_weights:{front:{weight_g:182,includes_brake_pads:true,includes_mounting_bolts:true},
      rear:{weight_g:178,includes_brake_pads:true,includes_mounting_bolts:true}}});
  await page.goto('/catalogue/?groupset=shimano-ultegra-r8000&type=brake-calipers');
  await expect(page.getByRole('link', {name:'BR-R8000', exact:true})).toHaveCount(1);
});

test('front and rear references remain readable without JavaScript', async ({browser}) => {
  const context = await browser.newContext({javaScriptEnabled:false,baseURL:'http://127.0.0.1:8787'});
  try {
    const page = await context.newPage();
    await page.goto('/components/shimano/br-r8000/');
    await expect(page.getByRole('region', {name:'Front caliper weight'})).toContainText('182 g');
    await expect(page.getByRole('region', {name:'Rear caliper weight'})).toContainText('178 g');
    await expect(page.getByRole('region', {name:'Rear caliper weight'}).getByRole('link')).toBeVisible();
  } finally { await context.close(); }
});

test('unknown caliper weights keep their basis and remain readable without JavaScript', async ({page, request}) => {
  await page.route('**/*.js', route=>route.abort());
  await page.goto('/components/shimano/br-4700/');
  await expect(detailRow(page, 'Weight').locator('dd > span')).toHaveText('Not yet sourced');
  await expect(detailRow(page, 'Weight basis').locator('dd')).toHaveText('Front and rear pair');
  const {data} = await (await request.get('/api/v1/components/shimano-br-4700.json')).json();
  expect(data.weight_g).toBeNull();
  expect(data.specifications.weight_basis).toBe('Pair');
  expect(data.specifications.includes_brake_pads).toBeUndefined();
});

test('6400 caliper reach variants and eight-speed shifters remain distinct', async ({page, request}) => {
  await page.goto('/catalogue/?groupset=shimano-600-ultegra-6400&type=brake-calipers');
  await expect(page.locator('#result-count')).toHaveText('3 components');
  for (const model of ['BR-6400-49', 'BR-6400-57', 'BR-6403-49']) {
    await expect(page.getByRole('link', {name:model, exact:true})).toBeVisible();
  }
  await page.getByRole('link', {name:'BR-6400-57', exact:true}).click();
  await expect(detailRow(page, 'Weight').locator('dd > span')).toHaveText('Not yet sourced');
  await expect(detailRow(page, 'Weight basis').locator('dd')).toHaveText('Front and rear pair');
  await page.goto('/groupsets/shimano/600-ultegra-6400/');
  await expect(page.getByRole('link', {name:'SL-6400-FCAI', exact:true})).toBeVisible();
  await page.getByRole('link', {name:'SL-6401', exact:true}).click();
  await expect(page.getByRole('heading', {name:'SL-6401', exact:true, level:1})).toBeVisible();
  const {data} = await (await request.get('/api/v1/components/shimano-sl-6401.json')).json();
  expect(data).toMatchObject({weight_g:67,specifications:{rear_speeds:[8],weight_basis:'Pair'}});
});

for (const [groupset, model, grams] of [
  ['shimano-105-1050', 'BR-1050', 335],
  ['shimano-exage-500ex', 'BR-A500', 326],
]) {
  test(`${model} calipers can be found by groupset without borrowing short-reach weights`, async ({page, request}) => {
    await page.goto(`/catalogue/?groupset=${groupset}&type=brake-calipers`);
    await expect(page.locator('#result-count')).toHaveText('2 components');
    await page.getByRole('link', {name:`${model}-49`, exact:true}).click();
    await expect(detailRow(page, 'Weight').locator('dd > span')).toHaveText(`${grams} g`);
    await expect(detailRow(page, 'Weight basis')).toContainText('Includes brake pads and mounting bolts.');
    await page.goto(`/catalogue/?groupset=${groupset}&type=brake-calipers`);
    await page.getByRole('link', {name:`${model}-57`, exact:true}).click();
    await expect(detailRow(page, 'Weight').locator('dd > span')).toHaveText('Not yet sourced');
    const {data} = await (await request.get(`/api/v1/components/shimano-${model.toLowerCase()}-57.json`)).json();
    expect(data.weight_g).toBeNull();
    expect(data.specifications.weight_basis).toBe('Pair');
  });
}

test('shared Motion calipers use one canonical long-reach record', async ({page, request}) => {
  await page.goto('/catalogue/?groupset=shimano-exage-motion&type=brake-calipers');
  await expect(page.locator('#result-count')).toHaveText('1 component');
  await page.getByRole('link', {name:'BR-A250-57', exact:true}).click();
  await expect(page).toHaveURL(/\/components\/shimano\/br-a250-57\/$/);
  await expect(detailRow(page, 'Weight').locator('dd > span')).toHaveText('Not yet sourced');
  const {data} = await (await request.get('/api/v1/components/shimano-br-a250-57.json')).json();
  expect(data.groupset_ids).toEqual(['shimano-exage-300ex', 'shimano-exage-motion']);
});
