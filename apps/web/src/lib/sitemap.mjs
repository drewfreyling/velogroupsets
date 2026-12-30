import {
  manufacturers,
  manufacturerUrl,
  groupsets,
  groupsetUrl,
  components,
  componentUrl,
  catalogueHistory,
  catalogueLastModified,
} from './catalogue.mjs';
import { latestDate } from './git-history.mjs';

const pages = [
  ['/', 'index.astro', true],
  ['/manufacturers/', 'manufacturers/index.astro', true],
  ['/catalogue/', 'catalogue.astro', true],
  ['/api-docs/', 'api-docs.astro', false],
  ['/compare/', 'compare.astro', true],
  ...['terms', 'privacy', 'community', 'copyright'].map((name) => [
    `/policies/${name}/`,
    `policies/${name}.astro`,
    false,
  ]),
];
export const sitemapRecords = [
  ...pages.map(([path, file, catalogue]) => {
    const last_modified = latestDate(
      catalogueHistory.files.get(`apps/web/src/pages/${file}`),
      catalogue ? catalogueLastModified : undefined,
      path === '/api-docs/' ? catalogueHistory.files.get('apps/api/openapi.json') : undefined,
    );
    if (!last_modified) throw new Error(`No Git modification date for sitemap page ${path}.`);
    return { path, last_modified };
  }),
  ...manufacturers.map((r) => ({ path: manufacturerUrl(r), last_modified: r.last_modified })),
  ...groupsets.map((r) => ({ path: groupsetUrl(r), last_modified: r.last_modified })),
  ...components.map((r) => ({ path: componentUrl(r), last_modified: r.last_modified })),
];
