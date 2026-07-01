globalThis.process ??= {}; globalThis.process.env ??= {};
import { g as getStorefrontContext, s as storefrontQuery } from '../../chunks/storefront_DnUMj8Zb.mjs';
import { g as getEnv } from '../../chunks/env_Bpwh8X9E.mjs';
export { r as renderers } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';

const CART_COOKIE = "cart_id";
function getCartIdFromCookie(cookieHeader) {
  if (!cookieHeader) return void 0;
  const match = cookieHeader.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${CART_COOKIE}=`));
  if (!match) return void 0;
  const raw = match.slice(match.indexOf("=") + 1);
  return raw ? decodeURIComponent(raw) : void 0;
}
function cartCookieHeader(cartId) {
  return `${CART_COOKIE}=${encodeURIComponent(cartId)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000`;
}
const CART_FRAGMENT = `#graphql
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    lines(first: 100) {
      nodes {
        id
        quantity
        attributes {
          key
          value
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            image {
              url
              altText
              width
              height
            }
            selectedOptions {
              name
              value
            }
            product {
              title
              handle
            }
            price {
              amount
              currencyCode
            }
          }
        }
      }
    }
    discountCodes {
      applicable
      code
    }
    cost {
      subtotalAmount {
        amount
        currencyCode
      }
      totalAmount {
        amount
        currencyCode
      }
    }
  }
`;
const CART_QUERY = `#graphql
  ${CART_FRAGMENT}
  query Cart($cartId: ID!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    cart(id: $cartId) {
      ...CartFields
    }
  }
`;
const CART_CREATE = `#graphql
  ${CART_FRAGMENT}
  mutation CartCreate($input: CartInput!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    cartCreate(input: $input) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;
const CART_LINES_ADD = `#graphql
  ${CART_FRAGMENT}
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;
const CART_LINES_UPDATE = `#graphql
  ${CART_FRAGMENT}
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;
const CART_LINES_REMOVE = `#graphql
  ${CART_FRAGMENT}
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const POST = async ({ request, cookies, locals }) => {
  const body = await request.json();
  const action = body.action;
  const locale = body.locale ?? locals.locale;
  const ctx = {
    ...getStorefrontContext(locals, getEnv(locals)),
    country: locale.country,
    language: locale.language
  };
  let cartId = getCartIdFromCookie(request.headers.get("cookie"));
  if (action === "get") {
    if (!cartId) return new Response(JSON.stringify({ cart: null }), { status: 200 });
    const data = await storefrontQuery(CART_QUERY, { cartId, ...ctx }, ctx);
    return new Response(JSON.stringify({ cart: data.cart }), { status: 200 });
  }
  if (action === "add") {
    const lines = body.lines;
    if (!cartId) {
      const created = await storefrontQuery(
        CART_CREATE,
        {
          input: {
            lines: lines.map((l) => ({
              merchandiseId: l.merchandiseId,
              quantity: l.quantity,
              attributes: l.attributes
            })),
            buyerIdentity: { countryCode: locale.country }
          },
          country: locale.country,
          language: locale.language
        },
        ctx
      );
      const cart2 = created.cartCreate?.cart;
      if (!cart2) {
        return new Response(JSON.stringify({ error: "cart create failed" }), {
          status: 400
        });
      }
      return new Response(JSON.stringify({ cart: cart2 }), {
        status: 200,
        headers: { "Set-Cookie": cartCookieHeader(cart2.id) }
      });
    }
    const updated = await storefrontQuery(
      CART_LINES_ADD,
      { cartId, lines, country: locale.country, language: locale.language },
      ctx
    );
    const cart = updated.cartLinesAdd?.cart;
    return new Response(JSON.stringify({ cart }), { status: 200 });
  }
  if (action === "update" && cartId) {
    const updated = await storefrontQuery(
      CART_LINES_UPDATE,
      {
        cartId,
        lines: body.lines,
        country: locale.country,
        language: locale.language
      },
      ctx
    );
    return new Response(JSON.stringify({ cart: updated.cartLinesUpdate?.cart }), {
      status: 200
    });
  }
  if (action === "remove" && cartId) {
    const updated = await storefrontQuery(
      CART_LINES_REMOVE,
      {
        cartId,
        lineIds: body.lineIds,
        country: locale.country,
        language: locale.language
      },
      ctx
    );
    return new Response(JSON.stringify({ cart: updated.cartLinesRemove?.cart }), {
      status: 200
    });
  }
  return new Response(JSON.stringify({ error: "invalid action" }), { status: 400 });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
