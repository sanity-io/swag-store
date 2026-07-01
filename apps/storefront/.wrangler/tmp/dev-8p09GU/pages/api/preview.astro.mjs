globalThis.process ??= {}; globalThis.process.env ??= {};
import { g as getEnv } from '../../chunks/env_Bpwh8X9E.mjs';
export { r as renderers } from '../../chunks/_@astro-renderers_hVdPMFhM.mjs';

const GET = async ({ url, cookies, redirect, locals }) => {
  const secret = getEnv(locals).SANITY_PREVIEW_SECRET;
  const enable = url.searchParams.get("enable");
  const disable = url.searchParams.get("disable");
  if (disable !== null) {
    cookies.delete("sanity-preview", { path: "/" });
    return redirect("/");
  }
  if (enable !== null && secret && enable === secret) {
    cookies.set("sanity-preview", "1", {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: true
    });
    const redirectTo = url.searchParams.get("redirect") ?? "/";
    return redirect(redirectTo);
  }
  return new Response("Invalid preview token", { status: 401 });
};
const POST = GET;

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
