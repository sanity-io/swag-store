globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate, m as maybeRenderHead, h as addAttribute } from '../chunks/astro/server_DepGXC55.mjs';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_Cd1bBVeq.mjs';
import { l as localizedPath } from '../chunks/i18n_Cdppud9y.mjs';
import { g as getStorefrontContext, s as storefrontQuery, c as POLICIES_QUERY } from '../chunks/storefront_DnUMj8Zb.mjs';
import { g as getEnv } from '../chunks/env_Bpwh8X9E.mjs';
export { r as renderers } from '../chunks/_@astro-renderers_hVdPMFhM.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const ctx = getStorefrontContext(Astro2.locals, getEnv(Astro2.locals));
  const data = await storefrontQuery(
    POLICIES_QUERY,
    { country: Astro2.locals.locale.country, language: Astro2.locals.locale.language },
    ctx
  );
  const policies = [
    data.shop.privacyPolicy,
    data.shop.shippingPolicy,
    data.shop.termsOfService,
    data.shop.refundPolicy
  ].filter(Boolean);
  const prefix = localizedPath(Astro2.locals.locale, "/policies");
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Policies", "locale": Astro2.locals.locale }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="px-4 py-8 max-w-3xl"> <h1 class="text-30 font-sans mb-8">Policies</h1> <ul class="space-y-4"> ${policies.map((policy) => renderTemplate`<li> <a${addAttribute(prefix + "/" + policy.handle, "href")} class="underline"> ${policy.title} </a> </li>`)} </ul> </main> ` })}`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/policies/index.astro", void 0);

const $$file = "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/policies/index.astro";
const $$url = "/policies";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
