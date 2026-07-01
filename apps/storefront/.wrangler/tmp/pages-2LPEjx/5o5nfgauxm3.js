// <define:__ROUTES__>
var define_ROUTES_default = {
  version: 1,
  include: [
    "/*"
  ],
  exclude: [
    "/_astro/*",
    "/fonts/*",
    "/images/*"
  ]
};

// ../../../../Library/Caches/pnpm/dlx/dfc3d6d0e9aa3bd72836030f0102151bcd9c04368b8b785e22eabf21fc66fd37/19edcc0eb16-34d4/node_modules/.pnpm/wrangler@4.102.0/node_modules/wrangler/templates/pages-dev-pipeline.ts
import worker from "/Users/kevin.green/Sites/swag-store/apps/storefront/.wrangler/tmp/pages-2LPEjx/bundledWorker-0.4145474729179961.mjs";
import { isRoutingRuleMatch } from "/Users/kevin.green/Library/Caches/pnpm/dlx/dfc3d6d0e9aa3bd72836030f0102151bcd9c04368b8b785e22eabf21fc66fd37/19edcc0eb16-34d4/node_modules/.pnpm/wrangler@4.102.0/node_modules/wrangler/templates/pages-dev-util.ts";
export * from "/Users/kevin.green/Sites/swag-store/apps/storefront/.wrangler/tmp/pages-2LPEjx/bundledWorker-0.4145474729179961.mjs";
var routes = define_ROUTES_default;
var pages_dev_pipeline_default = {
  fetch(request, env, context) {
    const { pathname } = new URL(request.url);
    for (const exclude of routes.exclude) {
      if (isRoutingRuleMatch(pathname, exclude)) {
        return env.ASSETS.fetch(request);
      }
    }
    for (const include of routes.include) {
      if (isRoutingRuleMatch(pathname, include)) {
        const workerAsHandler = worker;
        if (workerAsHandler.fetch === void 0) {
          throw new TypeError("Entry point missing `fetch` handler");
        }
        return workerAsHandler.fetch(request, env, context);
      }
    }
    return env.ASSETS.fetch(request);
  }
};
export {
  pages_dev_pipeline_default as default
};
//# sourceMappingURL=5o5nfgauxm3.js.map
