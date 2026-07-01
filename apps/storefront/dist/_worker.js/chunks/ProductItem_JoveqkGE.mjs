globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, m as maybeRenderHead, h as addAttribute, k as renderComponent, r as renderTemplate } from './astro/server_DepGXC55.mjs';
import { l as localizedPath } from './i18n_Cdppud9y.mjs';
import { P as ProductVariantForm } from './ProductVariantForm_Cg72Sioz.mjs';

const $$Astro = createAstro();
const $$ProductItem = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ProductItem;
  const { product, locale, loading = "lazy" } = Astro2.props;
  const href = localizedPath(locale, `/products/${product.handle}`);
  const image = product.featuredImage;
  return renderTemplate`${maybeRenderHead()}<div class="relative group"> <a${addAttribute(href, "href")} class="product-item block"> ${image?.url && renderTemplate`<img${addAttribute(image.altText ?? product.title, "alt")}${addAttribute(image.url, "src")}${addAttribute(loading, "loading")} class="w-full aspect-square object-cover">`} </a> <div class="absolute bottom-0 opacity-0 z-10 800:group-hover:opacity-100 transition-opacity duration-300 p-2 text-center w-full left-0 right-0"> ${renderComponent($$result, "ProductVariantForm", ProductVariantForm, { "client:visible": true, "productOptions": product.options, "selectedVariant": product.selectedOrFirstAvailableVariant, "category": product.tags?.[0], "client:component-hydration": "visible", "client:component-path": "@/components/cart/ProductVariantForm", "client:component-export": "default" })} </div> </div>`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/components/ProductItem.astro", void 0);

export { $$ProductItem as $ };
