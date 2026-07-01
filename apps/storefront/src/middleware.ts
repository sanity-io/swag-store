import {defineMiddleware} from 'astro:middleware';
import {getLocaleFromPathname} from '@/lib/i18n';

export const onRequest = defineMiddleware(async (context, next) => {
  const locale = getLocaleFromPathname(context.url.pathname);
  context.locals.locale = locale;

  if (locale.pathPrefix) {
    const stripped =
      context.url.pathname.slice(locale.pathPrefix.length) || '/';
    const rewritten = new URL(
      stripped + context.url.search,
      context.url.origin,
    );
    const response = await context.rewrite(rewritten);
    response.headers.set('X-Frame-Options', 'SAMEORIGIN');
    return response;
  }

  const response = await next();
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  return response;
});
