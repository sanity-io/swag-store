globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate } from '../../chunks/astro/server_DepGXC55.mjs';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_BHwAQ39m.mjs';
import { c as createSanityClient } from '../../chunks/client_C-IQAG-7.mjs';
import { g as getEnv } from '../../chunks/env_Bpwh8X9E.mjs';
import { P as PAGE_QUERY } from '../../chunks/portableText_D5S1F2Gt.mjs';
import { M as ModuleList } from '../../chunks/ModuleList_CSSBkWLH.mjs';
export { r as renderers } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';

const $$Astro = createAstro();
const $$handle = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$handle;
  const { handle } = Astro2.params;
  const preview = Astro2.cookies.has("sanity-preview");
  const sanity = createSanityClient(getEnv(Astro2.locals), preview);
  const page = await sanity.fetch(PAGE_QUERY, { handle });
  if (!page) return Astro2.redirect("/404");
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": page.title, "description": page.seo?.description, "locale": Astro2.locals.locale, "fullWidth": true }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "ModuleList", ModuleList, { "client:load": true, "modules": page.modules ?? [], "client:component-hydration": "load", "client:component-path": "@/components/modules/ModuleList", "client:component-export": "default" })} ` })}`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/pages/[handle].astro", void 0);

const $$file = "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/pages/[handle].astro";
const $$url = "/pages/[handle]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$handle,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
