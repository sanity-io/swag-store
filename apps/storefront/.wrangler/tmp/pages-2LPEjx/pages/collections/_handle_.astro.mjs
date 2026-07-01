globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../../chunks/astro/server_DepGXC55.mjs';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_Cd1bBVeq.mjs';
import { g as getStorefrontContext, s as storefrontQuery, a as COLLECTION_QUERY } from '../../chunks/storefront_DnUMj8Zb.mjs';
import { g as getEnv } from '../../chunks/env_Bpwh8X9E.mjs';
import { $ as $$ProductItem } from '../../chunks/ProductItem_ZDut1R1X.mjs';
export { r as renderers } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';

const $$Astro = createAstro();
const $$handle = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$handle;
  const { handle } = Astro2.params;
  const ctx = getStorefrontContext(Astro2.locals, getEnv(Astro2.locals));
  const data = await storefrontQuery(
    COLLECTION_QUERY,
    {
      handle,
      first: 48,
      country: Astro2.locals.locale.country,
      language: Astro2.locals.locale.language
    },
    ctx
  );
  const collection = data.collection;
  if (!collection) return Astro2.redirect("/404");
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": collection.title, "locale": Astro2.locals.locale, "fullWidth": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="p-4"> <h1 class="text-30 font-sans mb-2 uppercase">${collection.title}</h1> ${collection.description && renderTemplate`<p class="collection-description mb-6 max-w-[600px]">${collection.description}</p>`} </div> <div class="grid grid-cols-2 800:grid-cols-3 1200:grid-cols-4 gap-0"> ${collection.products.nodes.map((product, i) => renderTemplate`${renderComponent($$result2, "ProductItem", $$ProductItem, { "product": product, "locale": Astro2.locals.locale, "loading": i < 8 ? "eager" : "lazy" })}`)} </div> ` })}`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/collections/[handle].astro", void 0);

const $$file = "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/collections/[handle].astro";
const $$url = "/collections/[handle]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$handle,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
