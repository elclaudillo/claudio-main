// Every page search engines should list: home, Work and press pages in each
// language, the series pages, /live/ and /privacy/. New languages, Work sections and
// series are picked up on build. /admin/ and /ccname/ are left out (noindex).
import { getCollection } from 'astro:content';
import { langOrder, langPath, workSections, sectionPath } from '../lib/site.js';

export async function GET({ site }) {
  const perLanguage = ['', 'press/', ...workSections.map((s) => sectionPath(s.id))];
  const paths = [
    ...langOrder.flatMap((l) => perLanguage.map((p) => langPath(l) + p)),
    ...(await getCollection('series')).map((e) => `/series/${e.id}/`),
    '/live/',
    '/privacy/',
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
