globalThis.process ??= {}; globalThis.process.env ??= {};
import { j as jsxRuntimeExports, a as addLines } from './BaseLayout_Cd1bBVeq.mjs';
import { a as reactExports } from './_@astro-renderers_hVdPMFhM.mjs';

function Swatch({
  swatch,
  name
}) {
  const image = swatch?.image?.previewImage?.url;
  const color = swatch?.color;
  if (!image && !color) return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: name });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "aria-label": name,
      className: "product-option-label-swatch",
      style: { backgroundColor: color || "transparent" },
      children: image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: image, alt: name })
    }
  );
}
function ProductVariantForm({
  productOptions = [],
  selectedVariant,
  category
}) {
  const [currentVariant, setCurrentVariant] = reactExports.useState(
    selectedVariant
  );
  const [variantSelected, setVariantSelected] = reactExports.useState(
    productOptions.every((option) => option.optionValues.length === 1)
  );
  const [loading, setLoading] = reactExports.useState(false);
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "product-form", children: [
    productOptions.map((option) => {
      if (option.optionValues.length === 1) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "product-options font-sans font-bold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h5", { className: "uppercase sr-only", children: option.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-x-1 w-full justify-between mb-0", children: option.optionValues.map((value) => {
          const v = value.firstSelectableVariant;
          const available = v?.availableForSale;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: `product-options-item cursor-pointer w-full h-[34px] bg-black text-white md:hover:!bg-brand-yellow md:hover:text-black px-2 py-1 ${!available ? "opacity-30 cursor-not-allowed" : ""} ${variantSelected ? "hidden" : ""}`,
              onClick: () => {
                if (available && v) {
                  setVariantSelected(true);
                  setCurrentVariant(v);
                }
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Swatch, { swatch: v?.swatch, name: value.name })
            },
            option.name + value.name
          );
        }) })
      ] }, option.name);
    }),
    variantSelected && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
      productOptions[0]?.optionValues.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setVariantSelected(false),
          className: "text-white bg-brand-orange px-4 py-2",
          children: currentVariant?.title
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          disabled: !currentVariant?.availableForSale || loading,
          onClick: () => void handleAdd(),
          className: "w-full h-[34px] bg-black text-white uppercase md:hover:bg-brand-yellow md:hover:text-black disabled:opacity-30",
          children: currentVariant?.availableForSale ? "Add to cart" : "Sold out"
        }
      ) })
    ] })
  ] });
}

export { ProductVariantForm as P };
