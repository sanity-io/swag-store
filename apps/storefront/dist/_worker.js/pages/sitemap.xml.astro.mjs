globalThis.process ??= {}; globalThis.process.env ??= {};
import { g as getStorefrontContext, s as storefrontQuery, b as COLLECTIONS_QUERY } from '../chunks/storefront_DnUMj8Zb.mjs';
import { g as getEnv } from '../chunks/env_Bpwh8X9E.mjs';
export { r as renderers } from '../chunks/_@astro-renderers_hVdPMFhM.mjs';

const GET = async ({ url, locals }) => {
  const ctx = getStorefrontContext(locals, getEnv(locals));
  const data = await storefrontQuery(
    COLLECTIONS_QUERY,
    {
      first: 50,
      country: locals.locale.country,
      language: locals.locale.language
    },
    ctx
  );
  const urls = [
    url.origin,
    `${url.origin}/collections`,
    ...data.collections.nodes.map(
      (c) => `${url.origin}/collections/${c.handle}`
    )
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(
    (loc) => `  <url><loc>${loc}</loc><changefreq>daily</changefreq></url>`
  ).join("\n")}
</urlset>`;
  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "max-age=3600"
    }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
