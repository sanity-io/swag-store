globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate, m as maybeRenderHead, h as addAttribute } from '../chunks/astro/server_DepGXC55.mjs';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_Cd1bBVeq.mjs';
import { l as localizedPath } from '../chunks/i18n_Cdppud9y.mjs';
import { g as getStorefrontContext, s as storefrontQuery, b as COLLECTIONS_QUERY } from '../chunks/storefront_DnUMj8Zb.mjs';
import { g as getEnv } from '../chunks/env_Bpwh8X9E.mjs';
export { r as renderers } from '../chunks/_@astro-renderers_hVdPMFhM.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const ctx = getStorefrontContext(Astro2.locals, getEnv(Astro2.locals));
  const data = await storefrontQuery(
    COLLECTIONS_QUERY,
    {
      first: 50,
      country: Astro2.locals.locale.country,
      language: Astro2.locals.locale.language
    },
    ctx
  );
  const prefix = localizedPath(Astro2.locals.locale, "/collections");
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Collections", "locale": Astro2.locals.locale }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="px-4 py-8"> <h1 class="text-30 font-sans mb-8">Collections</h1> <ul class="grid grid-cols-2 md:grid-cols-3 gap-6"> ${data.collections.nodes.map((c) => renderTemplate`<li> <a${addAttribute(prefix + "/" + c.handle, "href")} class="underline"> ${c.title} </a> </li>`)} </ul> </main> ` })}`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/collections/index.astro", void 0);

const $$file = "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/collections/index.astro";
const $$url = "/collections";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
