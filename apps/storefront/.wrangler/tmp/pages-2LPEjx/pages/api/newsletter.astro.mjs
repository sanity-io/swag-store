globalThis.process ??= {}; globalThis.process.env ??= {};
import { c as createSanityClient } from '../../chunks/client_C-IQAG-7.mjs';
import { g as getEnv } from '../../chunks/env_Bpwh8X9E.mjs';
export { r as renderers } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';

const POST = async ({ request, locals }) => {
  const formData = await request.formData();
  const email = formData.get("email")?.toString();
  const acceptsMarketing = formData.get("acceptsMarketing")?.toString() || "declined";
  const productId = formData.get("productId")?.toString();
  if (!email || !email.includes("@")) {
    return new Response(JSON.stringify({ success: false, message: "Invalid email" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
  const client = createSanityClient(getEnv(locals));
  const existing = await client.fetch(
    `*[_type == "customer" && email == $email][0]`,
    { email }
  );
  if (existing) {
    await client.patch(existing._id).set({ acceptsMarketing }).commit();
    return new Response(JSON.stringify({ success: true, updated: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }
  await client.create({
    _type: "customer",
    email,
    acceptsMarketing,
    ...productId ? { backInStock: [{ _type: "reference", _ref: productId }] } : {}
  });
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
