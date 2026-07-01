import type {APIRoute} from 'astro';
import {COLLECTIONS_QUERY, getStorefrontContext, storefrontQuery} from '@/lib/shopify/storefront';
import {getEnv} from '@/lib/env';

export const GET: APIRoute = async ({url, locals}) => {
  const ctx = getStorefrontContext(locals, getEnv(locals));
  const data = await storefrontQuery(
    COLLECTIONS_QUERY,
    {
      first: 50,
      country: locals.locale.country,
      language: locals.locale.language,
    },
    ctx,
  );

  const urls = [
    url.origin,
    `${url.origin}/collections`,
    ...data.collections.nodes.map(
      (c: {handle: string}) => `${url.origin}/collections/${c.handle}`,
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (loc) => `  <url><loc>${loc}</loc><changefreq>daily</changefreq></url>`,
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'max-age=3600',
    },
  });
};
