globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate, m as maybeRenderHead, h as addAttribute } from '../../chunks/astro/server_DepGXC55.mjs';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_Cd1bBVeq.mjs';
import { l as localizedPath } from '../../chunks/i18n_Cdppud9y.mjs';
import { g as getStorefrontContext, s as storefrontQuery, C as CATALOG_QUERY } from '../../chunks/storefront_DnUMj8Zb.mjs';
import { g as getEnv } from '../../chunks/env_Bpwh8X9E.mjs';
import { $ as $$ProductItem } from '../../chunks/ProductItem_ZDut1R1X.mjs';
export { r as renderers } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';

const $$Astro = createAstro();
const $$All = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$All;
  const ctx = getStorefrontContext(Astro2.locals, getEnv(Astro2.locals));
  const data = await storefrontQuery(
    CATALOG_QUERY,
    {
      first: 100,
      country: Astro2.locals.locale.country,
      language: Astro2.locals.locale.language
    },
    ctx
  );
  const allProducts = data.products?.nodes ?? [];
  const category = Astro2.url.searchParams.get("category");
  const hasTag = (p, tag) => (p.tags ?? []).map((t) => t.toUpperCase()).includes(tag.toUpperCase());
  const filtered = category ? allProducts.filter((p) => hasTag(p, category)) : allProducts;
  const count = (tag) => allProducts.filter((p) => hasTag(p, tag)).length;
  const filters = [
    { label: "All Products", key: null, count: allProducts.length },
    { label: "Hats", key: "hats", count: count("Hats") },
    { label: "Clothing", key: "clothing", count: count("Clothing") },
    { label: "Accessories", key: "accessories", count: count("Accessories") },
    { label: "Goods", key: "goods", count: count("Goods") }
  ];
  const base = localizedPath(Astro2.locals.locale, "/collections/all");
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Sanity Market | All Products", "locale": Astro2.locals.locale, "fullWidth": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="fixed top-0 left-0 w-full p-4 z-10 800:max-w-[80%] pointer-events-none"> <div class="flex items-start leading-none flex-wrap gap-2 pointer-events-auto"> <span class="text-sm relative top-2 inline-block mr-8">FILTER</span> ${filters.map((f) => renderTemplate`<a${addAttribute(f.key ? `${base}?category=${f.key}` : base, "href")}${addAttribute([
    "text-24 800:text-56 mr-6 font-sans",
    (category ?? null) === f.key && "italic"
  ], "class:list")}> ${f.label} (${f.count})
</a>`)} </div> </div> <div class="grid grid-cols-2 800:grid-cols-4 gap-0 pt-[120px] 800:pt-[200px]"> ${filtered.map((product, i) => renderTemplate`${renderComponent($$result2, "ProductItem", $$ProductItem, { "product": product, "locale": Astro2.locals.locale, "loading": i < 8 ? "eager" : "lazy" })}`)} </div> ` })}`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/collections/all.astro", void 0);

const $$file = "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/collections/all.astro";
const $$url = "/collections/all";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$All,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
