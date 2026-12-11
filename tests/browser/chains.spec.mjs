import {test, expect} from '@playwright/test';

test('groupset chain links filter the catalogue and open the sourced reference',async({page,request})=>{
  await page.goto('/groupsets/shimano/105-r7000/');
  const chains=page.getByRole('link',{name:'Chains',exact:true});
  await expect(chains).toHaveAttribute('href','/catalogue/?groupset=shimano-105-r7000&type=chain');
  await chains.click();
  await expect(page.getByRole('combobox',{name:'Component type',exact:true})).toHaveValue('chain');
  await expect(page.locator('#result-count')).toHaveText('1 component');
  await page.getByRole('link',{name:'CN-HG601-11',exact:true}).click();
  await expect(page.getByRole('heading',{level:1,name:'CN-HG601-11',exact:true})).toBeVisible();
  await expect(page.getByText('257 g',{exact:true})).toBeVisible();
  await expect(page.getByText('114',{exact:true})).toBeVisible();
  await expect(page.getByText(/Manufacturer average: 257 g for a 114-link, 11-speed/)).toBeVisible();
  const record=(await (await request.get('/api/v1/components/shimano-cn-hg601-11.json')).json()).data;
  expect(record).toMatchObject({type:'chain',weight_g:257,specifications:{link_count:114,rear_speeds:11}});
  expect(record.groupset_ids).toEqual(['shimano-105-r7000','shimano-deore-m5100']);
});

test('a shared road and MTB chain retains one canonical identity',async({page})=>{
  for(const groupset of ['shimano-ultegra-r8000','shimano-deore-xt-m8000']){
    await page.goto('/catalogue/?'+new URLSearchParams({groupset,type:'chain'}));
    await expect(page.locator('#result-count')).toHaveText('1 component');
    await expect(page.getByRole('link',{name:'CN-HG701-11',exact:true})).toHaveAttribute('href','/components/shimano/cn-hg701-11/');
  }
});

test('chain comparisons retain the reference lengths rather than retail lengths',async({page})=>{
  const ids=['shimano-cn-m9100','shimano-cn-hg601-11','sram-cn-eagl-xx1-a1','sram-cn-eagl-gx-a1'];
  await page.goto('/compare/?'+new URLSearchParams({ids:ids.join(',')}));
  const row=label=>page.locator('#comparison-table tbody tr').filter({has:page.getByRole('rowheader',{name:label,exact:true})}).locator('td');
  await expect(row('Weight')).toHaveText(['242 g','257 g','239 g','244 g']);
  await expect(row('Link count')).toHaveText(['114','114','114','114']);
  await expect(row('Rear speeds')).toHaveText(['12','11','12','12']);
  await expect(row('Weight configuration and source notes').nth(3)).toContainText('126 links separately');
});

test.describe('without JavaScript',()=>{
  test.use({javaScriptEnabled:false});
  test('chain groupset and detail pages remain readable',async({page})=>{
    await page.goto('/groupsets/shimano/105-r7000/');
    await page.getByRole('link',{name:'CN-HG601-11',exact:true}).click();
    await expect(page.getByRole('heading',{name:'CN-HG601-11',level:1})).toBeVisible();
    await expect(page.getByText('257 g',{exact:true})).toBeVisible();
    await expect(page.getByText('114',{exact:true})).toBeVisible();
  });
});
