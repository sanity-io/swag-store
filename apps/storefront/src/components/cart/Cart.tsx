import {useEffect, useState} from 'react';
import {useCart} from './useCart';
import type {CartLine, Cart as CartType} from '@/lib/cart-store';

const CATEGORIES: Array<{key: string; label: string}> = [
  {key: 'hats', label: 'hats'},
  {key: 'clothing', label: 'clothing'},
  {key: 'accessories', label: 'accessories'},
  {key: 'goods', label: 'goods'},
];

function formatMoney(money?: {amount: string; currencyCode: string}) {
  if (!money?.amount) return '$0';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: money.currencyCode || 'USD',
  }).format(Number(money.amount));
}

const PlusIcon = ({open}: {open: boolean}) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    className={`transition-transform duration-300 transform ${open ? 'rotate-45' : ''}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M21.5459 11.9991H2.45406" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 21.545V2.45312" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function lineCategory(line: CartLine): string {
  return (
    line.attributes
      ?.find((a) => a.key === 'category')
      ?.value?.toLowerCase() ?? ''
  );
}

function CartLineItem({
  line,
  onRemove,
}: {
  line: CartLine;
  onRemove: (id: string) => void;
}) {
  const {merchandise, quantity} = line;
  const image = merchandise.image;
  const showTitle = merchandise.title && merchandise.title !== 'Default Title';
  return (
    <div className="h-full min-w-[160px] 800:min-w-[200px] bg-gray-100 relative">
      {image?.url && (
        <img
          alt={merchandise.product.title}
          className="h-full max-w-[200px] object-contain"
          src={image.url}
          loading="lazy"
        />
      )}
      <div className="absolute bottom-2 left-2 z-10 px-2 flex gap-2">
        {showTitle ? (
          <span className="block bg-white text-black px-2">{merchandise.title}</span>
        ) : (
          <span className="block bg-white text-black px-2">{quantity}</span>
        )}
        {showTitle && quantity > 1 && (
          <span className="block bg-white text-black px-1">({quantity})</span>
        )}
      </div>
      <button
        type="button"
        aria-label="Remove item"
        onClick={() => onRemove(line.id)}
        className="absolute bottom-0 right-0 z-10 w-[30px] h-[30px] 800:hover:bg-brand-red p-2 bg-black text-white"
      >
        x
      </button>
    </div>
  );
}

function CategoryRow({
  label,
  lines,
  onRemove,
}: {
  label: string;
  lines: CartLine[];
  onRemove: (id: string) => void;
}) {
  return (
    <div className="h-1/4 inline-flex bg-brand-yellow w-full justify-start items-center relative overflow-hidden">
      <div className="absolute top-0 left-0 px-1 z-10 text-white bg-black uppercase">
        {label} ({lines.length})
      </div>
      {lines.length > 0 ? (
        <ul className="relative flex flex-row h-full overflow-x-scroll gap-2">
          {lines.map((line) => (
            <li key={line.id} className="h-full">
              <CartLineItem line={line} onRemove={onRemove} />
            </li>
          ))}
        </ul>
      ) : (
        <a
          href={`/collections/all?category=${label}`}
          className="uppercase w-full h-full hover:border-black border border-transparent inline-flex items-center justify-center"
        >
          Select {label}
        </a>
      )}
    </div>
  );
}

function CheckoutBar({cart}: {cart: CartType | null}) {
  const total = cart?.totalQuantity ?? 0;
  const hasDiscount = cart?.discountCodes?.some((c) => c.applicable);
  return (
    <a
      href={cart?.checkoutUrl || '#'}
      className="group absolute bottom-0 left-0 z-20 w-full h-[40px] bg-black flex justify-between items-center"
    >
      <span className="text-white md:group-hover:text-brand-yellow py-2 px-[20px] inline-flex">
        Total ({total}):&nbsp;
        <span>
          {hasDiscount && cart?.cost?.totalAmount
            ? formatMoney(cart.cost.totalAmount)
            : formatMoney(cart?.cost?.subtotalAmount)}
        </span>
      </span>
      <span className="text-white text-right md:group-hover:text-brand-yellow font-sans font-bold capitalize text-16 py-2 px-[20px]">
        checkout
      </span>
    </a>
  );
}

export default function Cart() {
  const {cart, removeLines} = useCart();

  // Route-aware collapse: collection/page routes collapse the cart by default
  // on desktop, the homepage shows it expanded.
  const [collapsible, setCollapsible] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [collapsedMobile, setCollapsedMobile] = useState(true);

  useEffect(() => {
    const path = window.location.pathname;
    const secondary = path.includes('/collections/') || path.includes('/pages/');
    setCollapsible(secondary);
    setCollapsed(secondary);
    setCollapsedMobile(true);
  }, []);

  const handleRemove = (id: string) => void removeLines([id]);

  const linesByCategory = (key: string): CartLine[] =>
    cart?.lines?.nodes.filter((line) => lineCategory(line) === key) ?? [];

  const total = cart?.totalQuantity ?? 0;

  return (
    <div
      className={[
        'grid-bg w-full overflow-hidden 800:w-1/3 800:absolute order-0 800:order-2 right-0 bottom-0 duration-300 transition-all ease-in-out min-h-[40px] h-[40px] block bg-brand-yellow',
        collapsed ? '800:h-[80px] 800:min-h-[80px]' : '800:h-dvh',
        collapsedMobile ? '' : 'h-[calc(100dvh-80px)] z-[1000]',
      ].join(' ')}
    >
      {/* Desktop toggle (only when collapsible) */}
      <button
        type="button"
        className={`p-2 px-[20px] h-[40px] w-full hidden 800:flex cursor-pointer justify-between items-center bg-brand-yellow ${
          collapsible ? '' : '!hidden'
        }`}
        onClick={() => collapsible && setCollapsed(!collapsed)}
      >
        <div>
          <span>Cart</span> <span>({total})</span>
        </div>
        <PlusIcon open={!collapsed} />
      </button>

      {/* Mobile toggle */}
      <button
        type="button"
        className="p-2 h-[40px] w-full flex 800:hidden cursor-pointer justify-between items-center bg-brand-yellow"
        onClick={() => setCollapsedMobile(!collapsedMobile)}
      >
        <div>Cart ({total})</div>
        <PlusIcon open={!collapsedMobile} />
      </button>

      <div
        className={[
          'p-[20px] flex-col gap-4 hidden',
          collapsed ? '800:!hidden' : '800:flex',
          // Reserve the bottom 40px for the checkout bar, plus the toggle
          // (another 40px) when the cart is collapsible.
          collapsible ? '800:h-[calc(100%-80px)]' : '800:h-[calc(100%-40px)]',
          collapsedMobile ? '' : '!flex h-[calc(100%-80px)]',
        ].join(' ')}
      >
        {CATEGORIES.map((c) => (
          <CategoryRow
            key={c.key}
            label={c.label}
            lines={linesByCategory(c.key)}
            onRemove={handleRemove}
          />
        ))}
      </div>

      <CheckoutBar cart={cart} />
    </div>
  );
}
