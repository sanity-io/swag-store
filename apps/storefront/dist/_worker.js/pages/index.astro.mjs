globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate, l as renderScript } from '../chunks/astro/server_DepGXC55.mjs';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_BHwAQ39m.mjs';
import { c as createSanityClient } from '../chunks/client_C-IQAG-7.mjs';
import { g as getEnv } from '../chunks/env_Bpwh8X9E.mjs';
import { H as HOME_PAGE_QUERY, N as NESTED_HOME_PRODUCTS_QUERY } from '../chunks/portableText_D5S1F2Gt.mjs';
import { g as getStorefrontContext, s as storefrontQuery, e as PRODUCTS_BY_IDS_QUERY } from '../chunks/storefront_DnUMj8Zb.mjs';
import { M as ModuleList } from '../chunks/ModuleList_CSSBkWLH.mjs';
export { r as renderers } from '../chunks/_@astro-renderers_hVdPMFhM.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const env = getEnv(Astro2.locals);
  const preview = Astro2.cookies.has("sanity-preview");
  const sanity = createSanityClient(env, preview);
  const [home, productRefs] = await Promise.all([
    sanity.fetch(HOME_PAGE_QUERY),
    sanity.fetch(NESTED_HOME_PRODUCTS_QUERY)
  ]);
  const productIds = (productRefs?.products ?? []).flatMap(
    (entry) => (entry.product ?? []).map((p) => p.productId)
  ).filter(Boolean);
  const uniqueIds = [...new Set(productIds)];
  let products = [];
  if (uniqueIds.length > 0) {
    const ctx = getStorefrontContext(Astro2.locals, env);
    const data = await storefrontQuery(
      PRODUCTS_BY_IDS_QUERY,
      {
        ids: uniqueIds,
        country: Astro2.locals.locale.country,
        language: Astro2.locals.locale.language
      },
      ctx
    );
    products = (data.nodes ?? []).filter(Boolean);
  }
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Sanity Market", "description": "Content Operations for your Body.", "locale": Astro2.locals.locale }, { "default": async ($$result2) => renderTemplate`${preview && renderTemplate`${renderScript($$result2, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`}${renderComponent($$result2, "ModuleList", ModuleList, { "client:load": true, "modules": home?.modules ?? [], "products": products, "client:component-hydration": "load", "client:component-path": "@/components/modules/ModuleList", "client:component-export": "default" })} ` })}`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/index.astro", void 0);

const $$file = "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
