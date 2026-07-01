globalThis.process ??= {}; globalThis.process.env ??= {};
import { d as defineMiddleware, s as sequence } from './chunks/index_B9P1LpJg.mjs';
import { g as getLocaleFromPathname } from './chunks/i18n_Cdppud9y.mjs';
import './chunks/astro-designed-error-pages_CCSc4gY_.mjs';
import './chunks/astro/server_DepGXC55.mjs';

const onRequest$2 = defineMiddleware(async (context, next) => {
  const locale = getLocaleFromPathname(context.url.pathname);
  context.locals.locale = locale;
  if (locale.pathPrefix) {
    const stripped = context.url.pathname.slice(locale.pathPrefix.length) || "/";
    const rewritten = new URL(
      stripped + context.url.search,
      context.url.origin
    );
    const response2 = await context.rewrite(rewritten);
    response2.headers.set("X-Frame-Options", "SAMEORIGIN");
    return response2;
  }
  const response = await next();
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  return response;
});

const onRequest$1 = (context, next) => {
  if (context.isPrerendered) {
    context.locals.runtime ??= {
      env: process.env
    };
  }
  return next();
};

const onRequest = sequence(
	onRequest$1,
	onRequest$2
	
);

export { onRequest };
