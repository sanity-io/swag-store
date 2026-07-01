import type {APIRoute} from 'astro';

export const GET: APIRoute = async ({params, redirect}) => {
  const code = params.code;
  if (!code) return redirect('/cart');
  return redirect(`/cart?discount=${encodeURIComponent(code)}`);
};
