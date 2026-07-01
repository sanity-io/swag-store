globalThis.process ??= {}; globalThis.process.env ??= {};
import { r as renderers } from './chunks/_@astro-renderers_hVdPMFhM.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_HcbLLhxT.mjs';
import { manifest } from './manifest_D2FxJF7F.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/api/cart.astro.mjs');
const _page2 = () => import('./pages/api/health.astro.mjs');
const _page3 = () => import('./pages/api/newsletter.astro.mjs');
const _page4 = () => import('./pages/api/openai-product-feed/_format_.astro.mjs');
const _page5 = () => import('./pages/api/preview.astro.mjs');
const _page6 = () => import('./pages/cart.astro.mjs');
const _page7 = () => import('./pages/collections/all.astro.mjs');
const _page8 = () => import('./pages/collections/_handle_.astro.mjs');
const _page9 = () => import('./pages/collections.astro.mjs');
const _page10 = () => import('./pages/discount/_code_.astro.mjs');
const _page11 = () => import('./pages/pages/_handle_.astro.mjs');
const _page12 = () => import('./pages/policies/_handle_.astro.mjs');
const _page13 = () => import('./pages/policies.astro.mjs');
const _page14 = () => import('./pages/products/_handle_.astro.mjs');
const _page15 = () => import('./pages/robots.txt.astro.mjs');
const _page16 = () => import('./pages/sitemap.xml.astro.mjs');
const _page17 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["../../node_modules/.pnpm/@astrojs+cloudflare@12.6.13_@types+node@25.0.3_astro@5.18.2_@types+node@25.0.3_jiti@2.6_884e5b515265764c952d6f405f033883/node_modules/@astrojs/cloudflare/dist/entrypoints/image-endpoint.js", _page0],
    ["src/pages/api/cart.ts", _page1],
    ["src/pages/api/health.ts", _page2],
    ["src/pages/api/newsletter.ts", _page3],
    ["src/pages/api/openai-product-feed/[format].ts", _page4],
    ["src/pages/api/preview.ts", _page5],
    ["src/pages/cart.astro", _page6],
    ["src/pages/collections/all.astro", _page7],
    ["src/pages/collections/[handle].astro", _page8],
    ["src/pages/collections/index.astro", _page9],
    ["src/pages/discount/[code].ts", _page10],
    ["src/pages/pages/[handle].astro", _page11],
    ["src/pages/policies/[handle].astro", _page12],
    ["src/pages/policies/index.astro", _page13],
    ["src/pages/products/[handle].astro", _page14],
    ["src/pages/robots.txt.ts", _page15],
    ["src/pages/sitemap.xml.ts", _page16],
    ["src/pages/index.astro", _page17]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./noop-entrypoint.mjs'),
    middleware: () => import('./_astro-internal_middleware.mjs')
});
const _args = undefined;
const _exports = createExports(_manifest);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { __astrojsSsrVirtualEntry as default, pageMap };
