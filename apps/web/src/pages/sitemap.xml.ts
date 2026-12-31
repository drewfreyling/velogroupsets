import type { APIRoute } from 'astro';
import { sitemapRecords } from '../lib/sitemap.mjs';

const escapeXml = (value: string) =>
  value.replace(
    /[<>&"']/g,
    (char) =>
      ({
        '<': '&lt;',
        '>': '&gt;',
        '&': '&amp;',
        '"': '&quot;',
        "'": '&apos;',
      })[char]!,
  );

export const GET: APIRoute = () => {
  const records = new Map(sitemapRecords.map((record) => [record.path, record]));
  const entries = [...records.values()].map(
    ({ path, last_modified }) =>
      `<url><loc>${escapeXml(new URL(path, import.meta.env.SITE).href)}</loc><lastmod>${escapeXml(last_modified)}</lastmod></url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`,
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
};
