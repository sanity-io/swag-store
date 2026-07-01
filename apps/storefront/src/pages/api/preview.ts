import type {APIRoute} from 'astro';
import {getEnv} from '@/lib/env';

export const GET: APIRoute = async ({url, cookies, redirect, locals}) => {
  const secret = getEnv(locals).SANITY_PREVIEW_SECRET;
  const enable = url.searchParams.get('enable');
  const disable = url.searchParams.get('disable');

  if (disable !== null) {
    cookies.delete('sanity-preview', {path: '/'});
    return redirect('/');
  }

  if (enable !== null && secret && enable === secret) {
    cookies.set('sanity-preview', '1', {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: import.meta.env.PROD,
    });
    const redirectTo = url.searchParams.get('redirect') ?? '/';
    return redirect(redirectTo);
  }

  return new Response('Invalid preview token', {status: 401});
};

export const POST: APIRoute = GET;
