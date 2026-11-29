import { test, expect } from '@playwright/test';
import { manufacturers, manufacturerUrl, groupsets, groupsetUrl, components, componentUrl } from '../../apps/web/src/lib/catalogue.mjs';
import { sitemapRecords } from '../../apps/web/src/lib/sitemap.mjs';

test('sitemap contains every canonical catalogue page once and robots follows the environment', async ({page, request}) => {
  await page.goto('/');
  const origin = new URL(await page.locator('link[rel="canonical"]').getAttribute('href')).origin;
  const response = await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/xml');
  const xml = await response.text();
  const parsed = await page.evaluate(source => {
    const document = new DOMParser().parseFromString(source, 'application/xml');
    return {
      errors: document.querySelectorAll('parsererror').length,
      namespace: document.documentElement.namespaceURI,
      urls: [...document.querySelectorAll('url > loc')].map(node => node.textContent),
      records: [...document.querySelectorAll('url')].map(node => ({
        url: node.querySelector('loc')?.textContent,
        lastmod: node.querySelector('lastmod')?.textContent,
        count: node.querySelectorAll('lastmod').length,
      })),
    };
  }, xml);
  expect(parsed.errors).toBe(0);
  expect(parsed.namespace).toBe('http://www.sitemaps.org/schemas/sitemap/0.9');
  const paths = ['/', '/manufacturers/', '/catalogue/', '/compare/', '/api-docs/', '/policies/terms/', '/policies/privacy/', '/policies/community/', '/policies/copyright/', ...manufacturers.map(manufacturerUrl), ...groupsets.map(groupsetUrl), ...components.map(componentUrl)];
  expect(parsed.urls.sort()).toEqual(paths.map(path => new URL(path, origin).href).sort());
  expect(new Set(parsed.urls).size).toBe(parsed.urls.length);
  const dates = new Map(sitemapRecords.map(record => [new URL(record.path, origin).href, record.last_modified]));
  for (const record of parsed.records) {
    expect(record.count).toBe(1);
    expect(record.lastmod).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(record.lastmod).toBe(dates.get(record.url));
  }
  const catalogue = await (await request.get('/api/v1/catalogue.json')).json();
  for (const [records, url] of [[catalogue.data.manufacturers, manufacturerUrl],
    [catalogue.data.groupsets, groupsetUrl], [catalogue.data.components, componentUrl]]) {
    for (const record of records) expect(dates.get(new URL(url(record), origin).href)).toBe(record.last_modified);
  }
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(robots.headers()['content-type']).toContain('text/plain');
  expect(await robots.text()).toBe(origin === 'https://velogroupsets.com'
    ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n');
});
