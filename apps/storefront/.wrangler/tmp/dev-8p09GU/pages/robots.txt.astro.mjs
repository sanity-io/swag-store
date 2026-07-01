globalThis.process ??= {}; globalThis.process.env ??= {};
import { g as getStorefrontContext, s as storefrontQuery } from '../chunks/storefront_DnUMj8Zb.mjs';
import { g as getEnv } from '../chunks/env_Bpwh8X9E.mjs';
export { r as renderers } from '../chunks/_@astro-renderers_hVdPMFhM.mjs';

const ROBOTS_QUERY = `#graphql
  query StoreRobots($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    shop {
      id
    }
  }
`;
function shopIdFromGid(gid) {
  return gid.split("/").pop();
}
const GET = async ({ url, locals }) => {
  const ctx = getStorefrontContext(locals, getEnv(locals));
  const data = await storefrontQuery(
    ROBOTS_QUERY,
    { country: locals.locale.country, language: locals.locale.language },
    ctx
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
${shopId ? `Disallow: /${shopId}/checkouts` : ""}
${shopId ? `Disallow: /${shopId}/orders` : ""}`.trim();
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "max-age=86400"
    }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
