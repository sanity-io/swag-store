globalThis.process ??= {}; globalThis.process.env ??= {};
import { g as getStorefrontContext, s as storefrontQuery, S as SHOP_NAME_QUERY } from '../../chunks/storefront_DnUMj8Zb.mjs';
import { g as getEnv } from '../../chunks/env_Bpwh8X9E.mjs';
export { r as renderers } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';

const GET = async ({ locals }) => {
  try {
    const ctx = getStorefrontContext(locals, getEnv(locals));
    const data = await storefrontQuery(
      SHOP_NAME_QUERY,
      { country: locals.locale.country, language: locals.locale.language },
      ctx
    );
    return new Response(
      JSON.stringify({
        ok: true,
        shop: data.shop.name,
        locale: locals.locale
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: error instanceof Error ? error.message : "unknown"
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
