import type {APIRoute} from 'astro';
import {getStorefrontContext, storefrontQuery} from '@/lib/shopify/storefront';
import {getEnv} from '@/lib/env';

const PRODUCTS_QUERY = `#graphql
  query FeedProducts($country: CountryCode, $language: LanguageCode, $first: Int!)
    @inContext(country: $country, language: $language) {
    products(first: $first) {
      nodes {
        id
        handle
        title
        description
        vendor
        featuredImage {
          url
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

export const GET: APIRoute = async ({params, url, locals}) => {
  const format = params.format ?? 'json';
  const ctx = getStorefrontContext(locals, getEnv(locals));
  const data = await storefrontQuery(
    PRODUCTS_QUERY,
    {
      first: 100,
      country: locals.locale.country,
      language: locals.locale.language,
    },
    ctx,
  );

  const items = data.products.nodes.map(
    (p: {
      handle: string;
      title: string;
      description: string;
      vendor: string;
      featuredImage?: {url: string};
      priceRange: {minVariantPrice: {amount: string; currencyCode: string}};
    }) => ({
      id: p.handle,
      title: p.title,
      description: p.description,
      link: `${url.origin}/products/${p.handle}`,
      image_link: p.featuredImage?.url,
      price: `${p.priceRange.minVariantPrice.amount} ${p.priceRange.minVariantPrice.currencyCode}`,
      brand: p.vendor,
      availability: 'in_stock',
      enable_search: true,
      enable_checkout: false,
    }),
  );

  if (format === 'csv') {
    const header = Object.keys(items[0] ?? {}).join(',');
    const rows = items.map((row: Record<string, unknown>) =>
      Object.values(row)
        .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
        .join(','),
    );
    return new Response([header, ...rows].join('\n'), {
      headers: {'Content-Type': 'text/csv'},
    });
  }

  return new Response(JSON.stringify(items), {
    headers: {'Content-Type': 'application/json'},
  });
};
