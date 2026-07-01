/**
 * Framework-agnostic cart store shared across Astro islands.
 *
 * React Context cannot cross Astro island boundaries (each `client:*` island
 * is its own React root), so cart state lives in this module-level store.
 * Islands subscribe via the `useCart` hook (useSyncExternalStore).
 *
 * The cart id is an httpOnly cookie, so the client never reads it directly —
 * `/api/cart` resolves it server-side. The locale is likewise resolved by
 * middleware on the server, so the client only sends the action.
 */

export type Money = {amount: string; currencyCode: string};

export type CartLine = {
  id: string;
  quantity: number;
  attributes?: Array<{key: string; value: string}>;
  merchandise: {
    id: string;
    title: string;
    image?: {url: string; altText?: string | null} | null;
    selectedOptions?: Array<{name: string; value: string}>;
    product: {title: string; handle: string};
    price: Money;
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  lines: {nodes: CartLine[]};
  discountCodes?: Array<{applicable: boolean; code: string}>;
  cost: {
    subtotalAmount: Money;
    totalAmount?: Money;
  };
};

export type CartLineInput = {
  merchandiseId: string;
  quantity: number;
  attributes?: Array<{key: string; value: string}>;
};

type CartState = {
  cart: Cart | null;
  loading: boolean;
  initialized: boolean;
};

let state: CartState = {cart: null, loading: false, initialized: false};
const listeners = new Set<() => void>();

function setState(partial: Partial<CartState>) {
  state = {...state, ...partial};
  for (const listener of listeners) listener();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): CartState {
  return state;
}

async function postCart(body: Record<string, unknown>): Promise<Cart | null> {
  const res = await fetch('/api/cart', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await res.text());
  const data = (await res.json()) as {cart: Cart | null};
  return data.cart;
}

export async function refreshCart(): Promise<void> {
  setState({loading: true});
  try {
    const cart = await postCart({action: 'get'});
    setState({cart, loading: false, initialized: true});
  } catch {
    setState({loading: false, initialized: true});
  }
}

export async function addLines(lines: CartLineInput[]): Promise<void> {
  setState({loading: true});
  try {
    const cart = await postCart({action: 'add', lines});
    setState({cart, loading: false});
  } finally {
    setState({loading: false});
  }
}

export async function updateLine(id: string, quantity: number): Promise<void> {
  setState({loading: true});
  try {
    const cart = await postCart({action: 'update', lines: [{id, quantity}]});
    setState({cart, loading: false});
  } finally {
    setState({loading: false});
  }
}

export async function removeLines(ids: string[]): Promise<void> {
  setState({loading: true});
  try {
    const cart = await postCart({action: 'remove', lineIds: ids});
    setState({cart, loading: false});
  } finally {
    setState({loading: false});
  }
}

/** Fetch the current cart once, the first time any island mounts. */
export function ensureCartInitialized(): void {
  if (!state.initialized && !state.loading) {
    void refreshCart();
  }
}
