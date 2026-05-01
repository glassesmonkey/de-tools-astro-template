import { absoluteUrl } from '../lib/seo';

export const prerender = true;

export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
    },
  });
}
