import { indexable, site } from '../data/site';

// Vor dem Go-Live (SITE_INDEX != 1) alles sperren.
export const GET = () =>
  new Response(indexable ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
