import {redirect, type LoaderFunctionArgs} from 'react-router';

/**
 * Automatically applies a gift card found in the URL path.
 * If a cart exists it's updated with the gift card, otherwise a cart is
 * created with the gift card already applied. The applied gift card carries
 * through to checkout, so the recipient sees it active without re-entering it.
 *
 * This is what the "Gift card created" email links to, e.g.
 * `https://sanity.market/gift-card/{{ gift_card.code }}`.
 *
 * Note: the gift card code lives in the URL, which is acceptable because the
 * link is delivered to the gift card's owner (same code they'd type at
 * checkout). Extra query params added by email click-tracking (e.g. `syclid`)
 * are ignored — only the `$code` path segment is used.
 *
 * @example
 * /gift-card/abcd1234efgh5678?redirect=/collections/all
 */
export async function loader({request, context, params}: LoaderFunctionArgs) {
  const {cart} = context;
  const {code} = params;

  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);

  let redirectParam =
    searchParams.get('redirect') || searchParams.get('return_to') || '/';

  if (redirectParam.includes('//')) {
    // Avoid redirecting to external URLs to prevent phishing attacks
    redirectParam = '/';
  }

  searchParams.delete('redirect');
  searchParams.delete('return_to');
  // Drop email click-tracking noise so it doesn't linger on the storefront URL
  searchParams.delete('syclid');

  const query = searchParams.toString();
  const redirectUrl = query ? `${redirectParam}?${query}` : redirectParam;

  if (!code) {
    return redirect(redirectUrl);
  }

  const result = await cart.updateGiftCardCodes([code]);
  const headers = cart.setCartId(result.cart.id);

  // Using set-cookie on a 303 redirect will not work if the domain origin has a
  // port number (:3000). If there is no cart id and a new one is created in the
  // process, it will not be set in the cookie on localhost:3000.
  return redirect(redirectUrl, {
    status: 303,
    headers,
  });
}
