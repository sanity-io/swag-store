globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_DepGXC55.mjs';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_Cd1bBVeq.mjs';
export { r as renderers } from '../chunks/_@astro-renderers_hVdPMFhM.mjs';

const $$Astro = createAstro();
const $$Cart = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Cart;
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Cart", "locale": Astro2.locals.locale }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="px-4 py-8"> <h1 class="text-30 font-sans mb-4 uppercase">Cart</h1> <p class="uppercase">
Your cart is always available in the yellow panel at the bottom-right of every
      page. Checkout uses Shopify's hosted checkout.
</p> </main> ` })}`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/cart.astro", void 0);

const $$file = "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/cart.astro";
const $$url = "/cart";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Cart,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
