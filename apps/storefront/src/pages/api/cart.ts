import type {APIRoute} from 'astro';
import {
  cartCookieHeader,
  CART_CREATE,
  CART_LINES_ADD,
  CART_LINES_REMOVE,
  CART_LINES_UPDATE,
  CART_QUERY,
  getCartIdFromCookie,
} from '@/lib/shopify/cart';
import {getStorefrontContext, storefrontQuery} from '@/lib/shopify/storefront';
import {getEnv} from '@/lib/env';

export const POST: APIRoute = async ({request, cookies, locals}) => {
  const body = await request.json();
  const action = body.action as string;
  const locale = body.locale ?? locals.locale;
  const ctx = {
    ...getStorefrontContext(locals, getEnv(locals)),
    country: locale.country,
    language: locale.language,
  };

  let cartId = getCartIdFromCookie(request.headers.get('cookie'));

  if (action === 'get') {
    if (!cartId) return new Response(JSON.stringify({cart: null}), {status: 200});
    const data = await storefrontQuery(CART_QUERY, {cartId, ...ctx}, ctx);
    return new Response(JSON.stringify({cart: data.cart}), {status: 200});
  }

  if (action === 'add') {
    const lines = body.lines as Array<{
      merchandiseId: string;
      quantity: number;
      attributes?: Array<{key: string; value: string}>;
    }>;
    if (!cartId) {
      const created = await storefrontQuery(
        CART_CREATE,
        {
          input: {
            lines: lines.map((l) => ({
              merchandiseId: l.merchandiseId,
              quantity: l.quantity,
              attributes: l.attributes,
            })),
            buyerIdentity: {countryCode: locale.country},
          },
          country: locale.country,
          language: locale.language,
        },
        ctx,
      );
      const cart = created.cartCreate?.cart;
      if (!cart) {
        return new Response(JSON.stringify({error: 'cart create failed'}), {
          status: 400,
        });
      }
      return new Response(JSON.stringify({cart}), {
        status: 200,
        headers: {'Set-Cookie': cartCookieHeader(cart.id)},
      });
    }
    const updated = await storefrontQuery(
      CART_LINES_ADD,
      {cartId, lines, country: locale.country, language: locale.language},
      ctx,
    );
    const cart = updated.cartLinesAdd?.cart;
    return new Response(JSON.stringify({cart}), {status: 200});
  }

  if (action === 'update' && cartId) {
    const updated = await storefrontQuery(
      CART_LINES_UPDATE,
      {
        cartId,
        lines: body.lines,
        country: locale.country,
        language: locale.language,
      },
      ctx,
    );
    return new Response(JSON.stringify({cart: updated.cartLinesUpdate?.cart}), {
      status: 200,
    });
  }

  if (action === 'remove' && cartId) {
    const updated = await storefrontQuery(
      CART_LINES_REMOVE,
      {
        cartId,
        lineIds: body.lineIds,
        country: locale.country,
        language: locale.language,
      },
      ctx,
    );
    return new Response(JSON.stringify({cart: updated.cartLinesRemove?.cart}), {
      status: 200,
    });
  }

  return new Response(JSON.stringify({error: 'invalid action'}), {status: 400});
};
