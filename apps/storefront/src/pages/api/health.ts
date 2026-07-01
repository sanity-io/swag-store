import type {APIRoute} from 'astro';
import {getStorefrontContext, SHOP_NAME_QUERY, storefrontQuery} from '@/lib/shopify/storefront';
import {getEnv} from '@/lib/env';

export const GET: APIRoute = async ({locals}) => {
  try {
    const ctx = getStorefrontContext(locals, getEnv(locals));
    const data = await storefrontQuery(
      SHOP_NAME_QUERY,
      {country: locals.locale.country, language: locals.locale.language},
      ctx,
    );
    return new Response(
      JSON.stringify({
        ok: true,
        shop: data.shop.name,
        locale: locals.locale,
      }),
      {status: 200, headers: {'Content-Type': 'application/json'}},
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: error instanceof Error ? error.message : 'unknown',
      }),
      {status: 500, headers: {'Content-Type': 'application/json'}},
    );
  }
};
