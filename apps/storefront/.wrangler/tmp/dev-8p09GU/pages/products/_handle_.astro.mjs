globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate } from '../../chunks/astro/server_DepGXC55.mjs';
import { j as jsxRuntimeExports, a as addLines, $ as $$BaseLayout } from '../../chunks/BaseLayout_Cd1bBVeq.mjs';
import { c as createSanityClient } from '../../chunks/client_C-IQAG-7.mjs';
import { a as PortableText, p as portableRichText, S as SANITY_PRODUCT_QUERY } from '../../chunks/portableText_Cjcxf2i9.mjs';
import { g as getStorefrontContext, s as storefrontQuery, d as PRODUCT_QUERY } from '../../chunks/storefront_DnUMj8Zb.mjs';
import { g as getEnv } from '../../chunks/env_Bpwh8X9E.mjs';
import { a as reactExports } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';
export { r as renderers } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';

const ArrowBack = () => /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-full h-full duration-300 transition-colors", width: "50", height: "50", viewBox: "0 0 50 50", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M42.1875 25H7.8125", stroke: "currentColor", strokeWidth: "3.125", strokeLinecap: "round", strokeLinejoin: "round" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21.875 10.9375L7.8125 25L21.875 39.0625", stroke: "currentColor", strokeWidth: "3.125", strokeLinecap: "round", strokeLinejoin: "round" })
] });
function formatMoney(money) {
  if (!money?.amount) return "";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: money.currencyCode || "USD"
  }).format(Number(money.amount));
}
function Swatch({ value }) {
  const image = value.swatch?.image?.previewImage?.url;
  const color = value.swatch?.color;
  if (!image && !color) return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: value.name });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      "aria-label": value.name,
      className: "product-option-label-swatch",
      style: { backgroundColor: color || "transparent" },
      children: image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: image, alt: value.name })
    }
  );
}
function ProductDetail({
  product,
  sanityBody,
  sanityImages = [],
  category
}) {
  const first = product.selectedOrFirstAvailableVariant ?? product.variants.nodes[0];
  const [selected, setSelected] = reactExports.useState(() => {
    const init = {};
    (first?.selectedOptions ?? []).forEach((o) => {
      init[o.name] = o.value;
    });
    return init;
  });
  const [loading, setLoading] = reactExports.useState(false);
  const currentVariant = reactExports.useMemo(() => {
    return product.variants.nodes.find(
      (v) => v.selectedOptions.every((o) => selected[o.name] === o.value)
    ) ?? first;
  }, [selected, product.variants.nodes, first]);
  const heroImage = currentVariant?.image?.url || product.featuredImage?.url;
  const handleAdd = async () => {
    if (!currentVariant) return;
    setLoading(true);
    try {
      await addLines([
        {
          merchandiseId: currentVariant.id,
          quantity: 1,
          attributes: category ? [{ key: "category", value: category.toLowerCase() }] : void 0
        }
      ]);
    } finally {
      setLoading(false);
    }
  };
  const available = currentVariant?.availableForSale;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray grid grid-cols-2 gap-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => window.history.back(),
        className: "fixed cursor-pointer 800:hover:text-brand-yellow top-4 w-[60px] h-[60px] 800:w-[80px] 800:h-[80px] z-20 left-4",
        "aria-label": "Go back",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowBack, {})
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 800:col-span-1 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 w-full h-[125%] grid-bg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10", children: [
        heroImage && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: heroImage, alt: product.title, className: "w-full aspect-square object-contain" }),
        sanityImages.map((image, index) => {
          const url = image?.asset?.url;
          if (!url) return null;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: url,
              alt: image.alt || `Product image ${index + 1}`,
              className: "object-cover w-full"
            },
            image._key || index
          );
        })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 800:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex 800:h-[calc(100vh-30px)] 800:sticky top-0 flex-col justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-24 800:text-56 font-sans mt-0 leading-none", children: [
        product.title,
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "product-price", children: currentVariant?.compareAtPrice ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "product-price-on-sale", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatMoney(currentVariant.price) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("s", { children: formatMoney(currentVariant.compareAtPrice) })
        ] }) : formatMoney(currentVariant?.price) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-[60px]", children: [
        sanityBody ? /* @__PURE__ */ jsxRuntimeExports.jsx(PortableText, { value: sanityBody, components: portableRichText }) : product.descriptionHtml ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shopify-text", dangerouslySetInnerHTML: { __html: product.descriptionHtml } }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "uppercase mt-4", children: "Please allow up to 1-2 weeks for delivery." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "product-form border-t border-black mt-8", children: product.options.map((option) => {
          if (option.optionValues.length === 1) return null;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "product-options flex items-center py-2 border-b border-black",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h5", { className: "uppercase mr-8", children: option.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "product-options-grid", children: option.optionValues.map((value) => {
                  const isSelected = selected[option.name] === value.name;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "product-options-item px-2",
                      style: {
                        backgroundColor: isSelected ? "black" : "transparent",
                        color: isSelected ? "white" : "black"
                      },
                      onClick: () => setSelected((prev) => ({ ...prev, [option.name]: value.name })),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Swatch, { value })
                    },
                    option.name + value.name
                  );
                }) })
              ]
            },
            option.name
          );
        }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky w-full bottom-[40px] col-span-2 -mt-[40px] z-30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        disabled: !available || loading,
        onClick: () => void handleAdd(),
        className: "w-full bg-brand-green !text-black font-sans text-16 font-bold h-[40px] disabled:opacity-60 md:hover:bg-brand-green/80",
        children: loading ? "Adding…" : available ? "Add to cart" : "Sold out"
      }
    ) })
  ] });
}

const $$Astro = createAstro();
const $$handle = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$handle;
  const { handle } = Astro2.params;
  const env = getEnv(Astro2.locals);
  const ctx = getStorefrontContext(Astro2.locals, env);
  const preview = Astro2.cookies.has("sanity-preview");
  const [shopify, sanity] = await Promise.all([
    storefrontQuery(
      PRODUCT_QUERY,
      {
        handle,
        country: Astro2.locals.locale.country,
        language: Astro2.locals.locale.language
      },
      ctx
    ),
    createSanityClient(env, preview).fetch(SANITY_PRODUCT_QUERY, { handle })
  ]);
  const product = shopify.product;
  if (!product) return Astro2.redirect("/404");
  const category = sanity?.category?.slug?.current ?? sanity?.category?.title ?? null;
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": `Sanity Market | ${product.title}`, "description": sanity?.seo?.description, "locale": Astro2.locals.locale }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "ProductDetail", ProductDetail, { "client:load": true, "product": product, "sanityBody": sanity?.body, "sanityImages": sanity?.images ?? [], "category": category, "client:component-hydration": "load", "client:component-path": "@/components/product/ProductDetail", "client:component-export": "default" })} ` })}`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/products/[handle].astro", void 0);

const $$file = "/Users/kevin.green/Sites/swag-store/apps/storefront/src/pages/products/[handle].astro";
const $$url = "/products/[handle]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$handle,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
