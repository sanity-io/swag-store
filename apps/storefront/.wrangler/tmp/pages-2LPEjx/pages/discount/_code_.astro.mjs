globalThis.process ??= {}; globalThis.process.env ??= {};
export { r as renderers } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';

const GET = async ({ params, redirect }) => {
  const code = params.code;
  if (!code) return redirect("/cart");
  return redirect(`/cart?discount=${encodeURIComponent(code)}`);
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
