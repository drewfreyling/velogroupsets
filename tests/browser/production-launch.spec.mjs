import { test, expect } from '@playwright/test';

test('production catalogue browsing and themes work with community galleries', async ({ page }) => {
  const communityRequests = [];
  page.on('request', (r) => {
    if (new URL(r.url()).pathname.startsWith('/api/')) communityRequests.push(r.url());
  });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://velogroupsets.com/');
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Account', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Dark mode', exact: true }).click();
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(11, 21, 20)');
  await page.getByRole('link', { name: 'Search the catalogue', exact: true }).click();
  await page.locator('#query').fill('RD-R7000-GS');
  await expect(page.locator('#result-count')).toHaveText('1 component');
  await page.getByRole('link', { name: 'RD-R7000-GS', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'RD-R7000-GS', level: 1, exact: true })).toBeVisible();
  await expect(page.locator('[data-photo-gallery]')).toBeVisible();
  await expect(page.locator('[data-upload-availability]')).toContainText('Photo uploads are not open yet');
  await expect(page.locator('[data-add-photo]')).toBeHidden();
  await expect(page.getByRole('link', { name: 'Add a photo', exact: true })).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://velogroupsets.com/components/shimano/rd-r7000-gs/',
  );
  expect(communityRequests.map((url) => new URL(url).pathname)).toContain(
    '/api/components/shimano-rd-r7000-gs/photos',
  );
});

test('production sign-in is available while uploads and moderator access stay gated', async ({ page }) => {
  await page.route('https://challenges.cloudflare.com/**', (route) => route.abort());
  await page.goto('/account/');
  await expect(page.locator('#sign-in-form')).toBeVisible();
  await expect(page.locator('[name=accepted_terms]')).not.toBeChecked();
  await page.goto('/upload/?component=shimano-rd-r7000-gs');
  await expect(page.locator('#upload-message')).toContainText('Photo uploads are not open yet');
  await expect(page.locator('#upload-form')).toBeHidden();
  await page.goto('/moderation/');
  await expect(page.locator('#moderation-content')).toBeHidden();
  await expect(page.locator('#moderation-message')).toContainText('Sign in with a moderator account');
});

test('production exposes public galleries but keeps private routes protected', async ({ request }) => {
  const config = await (await request.get('/api/community/config')).json();
  expect(config).toMatchObject({ communityAvailable: true, signInAvailable: true, uploadsAvailable: false });
  expect(config.turnstileSiteKey).toBeTruthy();
  const session = await request.get('/api/session');
  expect(session.headers()['cache-control']).toBe('no-store');
  expect(await session.json()).toMatchObject({ user: null, uploadsAvailable: false });
  const gallery = await request.get('/api/components/shimano-rd-r7000-gs/photos');
  expect(gallery.status()).toBe(200);
  expect((await gallery.json()).photos).toEqual(expect.any(Array));
  for (const path of [
    '/api/moderation',
    '/api/account/photos',
    '/api/photos/00000000-0000-4000-8000-000000000001/preview',
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(401);
    expect(response.headers()['cache-control']).toBe('no-store');
  }
  expect((await request.post('/api/uploads')).status()).toBe(401);
  const data = await request.get('/api/v1/components/shimano-br-r7000.json');
  expect(data.status()).toBe(200);
  expect(data.headers()['x-catalogue-delivery']).toBe('static-assets');
  expect(data.headers()['cache-control']).toBe('public, max-age=86400, must-revalidate');
});

test('production indexing, policies and 404 responses match launch settings', async ({ page, request }) => {
  expect(await (await request.get('/robots.txt')).text()).toBe(
    'User-agent: *\nAllow: /\nSitemap: https://velogroupsets.com/sitemap.xml\n',
  );
  const xml = await (await request.get('/sitemap.xml')).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
  expect(urls.length).toBeGreaterThan(0);
  expect(urls.every((url) => url.origin === 'https://velogroupsets.com')).toBe(true);
  expect(urls.some((url) => /^\/(account|upload|report|moderation)\//.test(url.pathname))).toBe(false);
  await page.goto('/policies/privacy/');
  await expect(page.getByText('Draft policies.', { exact: false })).toHaveCount(0);
  await expect(page.getByText('This release is a read-only catalogue.', { exact: false })).toHaveCount(0);
  await expect(page.locator('a[href="mailto:contact@velogroupsets.com"]')).toBeVisible();
  expect((await request.get('/not-a-real-page/')).status()).toBe(404);
});

test('production comparisons use static catalogue assets without dynamic API calls', async ({ page }) => {
  const dynamic = [];
  page.on('request', (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith('/api/') && !path.startsWith('/api/v1/')) dynamic.push(path);
  });
  await page.goto('/compare/?ids=shimano-rd-r7000-gs,shimano-rd-r8000-gs');
  await expect(page.locator('#comparison-status')).toHaveText('2 of 4 components selected. 2 loaded.');
  await expect(page.locator('#comparison-table thead th')).toHaveCount(3);
  await expect(page.getByRole('link', { name: 'Account', exact: true })).toBeVisible();
  expect(dynamic).toEqual([]);
});
