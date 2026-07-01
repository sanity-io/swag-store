globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate, m as maybeRenderHead, h as addAttribute, u as unescapeHTML } from '../../chunks/astro/server_DepGXC55.mjs';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_BHwAQ39m.mjs';
import { l as localizedPath } from '../../chunks/i18n_Cdppud9y.mjs';
import { g as getStorefrontContext, s as storefrontQuery, P as POLICY_QUERY } from '../../chunks/storefront_DnUMj8Zb.mjs';
import { g as getEnv } from '../../chunks/env_Bpwh8X9E.mjs';
export { r as renderers } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';

const $$Astro = createAstro();
const $$handle = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$handle;
  const { handle } = Astro2.params;
  const policyName = (handle ?? "").replace(
    /-([a-z])/g,
    (_, m1) => m1.toUpperCase()
  );
  const validPolicies = [
    "privacyPolicy",
    "shippingPolicy",
    "termsOfService",
    "refundPolicy"
  ];
  if (!validPolicies.includes(policyName)) return Astro2.redirect("/404");
  const ctx = getStorefrontContext(Astro2.locals, getEnv(Astro2.locals));
  const data = await storefrontQuery(
    POLICY_QUERY,
    {
      country: Astro2.locals.locale.country,
      language: Astro2.locals.locale.language,
      privacyPolicy: policyName === "privacyPolicy",
      shippingPolicy: policyName === "shippingPolicy",
      termsOfService: policyName === "termsOfService",
      refundPolicy: policyName === "refundPolicy"
    },
    ctx
  );
  const policy = data.shop?.[policyName];
  if (!policy) return Astro2.redirect("/404");
  const home = localizedPath(Astro2.locals.locale, "/");
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": policy.title, "locale": Astro2.locals.locale, "fullWidth": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="bg-black text-white min-h-screen"> <a${addAttribute(home, "href")} class="fixed text-white top-4 w-[60px] h-[60px] 800:w-[80px] 800:h-[80px] z-20 left-4"> <svg class="w-full h-full" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M42.1875 25H7.8125" stroke="currentColor" stroke-width="3.125" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M21.875 10.9375L7.8125 25L21.875 39.0625" stroke="currentColor" stroke-width="3.125" stroke-linecap="round" stroke-linejoin="round"></path> </svg> </a> <div class="shopify-text pt-40 p-4 max-w-3xl"> <h1 class="font-sans my-4 text-18 800:text-30">${policy.title}</h1> <div>${unescapeHTML(policy.body)}</div> </div> </div> ` })}`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/policies/[handle].astro", void 0);

const $$file = "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/policies/[handle].astro";
const $$url = "/policies/[handle]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$handle,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
