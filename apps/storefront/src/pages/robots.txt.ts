import type {APIRoute} from 'astro';
import {getStorefrontContext, storefrontQuery} from '@/lib/shopify/storefront';
import {getEnv} from '@/lib/env';

const ROBOTS_QUERY = `#graphql
  query StoreRobots($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    shop {
      id
    }
  }
`;

function shopIdFromGid(gid: string) {
  return gid.split('/').pop();
}

export const GET: APIRoute = async ({url, locals}) => {
  const ctx = getStorefrontContext(locals, getEnv(locals));
  const data = await storefrontQuery(
    ROBOTS_QUERY,
    {country: locals.locale.country, language: locals.locale.language},
    ctx,
  );
  const shopId = shopIdFromGid(data.shop.id);
  const sitemapUrl = `${url.origin}/sitemap.xml`;
  const body = `User-agent: *
Disallow: /admin
Disallow: /cart
Disallow: /checkouts/
Disallow: /checkout
Disallow: /carts
Disallow: /account
Disallow: /policies/
Disallow: /search
Allow: /search/
Sitemap: ${sitemapUrl}
${shopId ? `Disallow: /${shopId}/checkouts` : ''}
${shopId ? `Disallow: /${shopId}/orders` : ''}`.trim();

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'max-age=86400',
    },
  });
};
