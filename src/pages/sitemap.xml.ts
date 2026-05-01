import { websiteConfig } from '../config/website';
import { getEnabledTools } from '../lib/tools';
import { absoluteUrl, escapeXml } from '../lib/seo';

export const prerender = true;

export function GET() {
  const staticPages = ['/', '/impressum/', '/datenschutz/', '/cookie-einstellungen/'];
  const toolPages = getEnabledTools().map((tool) => `/${tool.slug}/`);
  const urls = [...staticPages, ...toolPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url>\n    <loc>${escapeXml(absoluteUrl(url))}</loc>\n    <changefreq>${url === '/' ? 'weekly' : 'monthly'}</changefreq>\n  </url>`)
    .join('\n')}\n</urlset>`;

  return new Response(xml, {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=3600',
      'x-site': websiteConfig.site.name,
    },
  });
}
