globalThis.process ??= {}; globalThis.process.env ??= {};
const __vite_import_meta_env__ = {"ASSETS_PREFIX": undefined, "BASE_URL": "/", "DEV": false, "MODE": "production", "PROD": true, "PUBLIC_CHECKOUT_DOMAIN": "checkout.sanity.market", "PUBLIC_STOREFRONT_API_TOKEN": "9f909c4142ed928d2eaeb66088dc9915", "PUBLIC_STOREFRONT_API_VERSION": "2025-07", "PUBLIC_STOREFRONT_ID": "1000043130", "PUBLIC_STORE_DOMAIN": "squigglemart.myshopify.com", "SITE": undefined, "SSR": true};
function getEnv(locals) {
  const runtimeEnv = locals?.runtime?.env ?? {};
  return { ...Object.assign(__vite_import_meta_env__, {}), ...runtimeEnv };
}

export { getEnv as g };
