globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, m as maybeRenderHead, h as addAttribute, r as renderTemplate, k as renderComponent, o as renderHead, p as renderSlot } from './astro/server_DepGXC55.mjs';
/* empty css                        */
import { l as localizedPath, a as getSupportedLocalesSync } from './i18n_Cdppud9y.mjs';
import { b as requireReact, a as reactExports } from './_@astro-renderers_hVdPMFhM.mjs';

const $$Astro$2 = createAstro();
const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Header;
  const { locale } = Astro2.props;
  const MENU = [
    { id: "collections", title: "Collections", url: "/collections/all" },
    { id: "about", title: "About", url: "/pages/about" }
  ];
  const items = MENU.map((item) => ({
    ...item,
    url: localizedPath(locale, item.url)
  }));
  const home = localizedPath(locale, "/");
  return renderTemplate`${maybeRenderHead()}<header class="sticky bottom-0 order-2 800:order-1 left-0 w-full 800:w-2/3 z-30 bg-white h-[40px] flex flex-wrap justify-between items-center"> <div class="w-full 800:grid 800:grid-cols-2 justify-between h-[40px] flex items-center"> <a class="p-0 h-full inline-flex justify-between items-center"${addAttribute(home, "href")}> <span class="800:bg-brand-orange 800:min-w-[100px] px-2 hidden 800:inline-flex items-center justify-center h-full"> <svg width="70" height="26" viewBox="0 0 70 26" fill="none"> <g clip-path="url(#clip0_565_3490)"> <path d="M7.19902 9.32063C5.37583 7.94521 3.53018 6.88052 3.53018 5.3278C3.53018 4.39654 4.35244 3.44289 5.48714 3.44289C7.53298 3.44289 8.73316 5.57228 9.91183 8.23354H10.6452V2.11133H5.53111C1.30661 2.11133 0.0615234 4.66248 0.0615234 6.65843C0.0615234 9.27584 2.21868 10.8286 4.66395 12.6472C6.37582 13.9116 7.8211 15.0873 7.8211 16.4404C7.8211 17.9044 6.82016 18.747 5.55263 18.747C4.19622 18.747 2.19529 16.9722 0.793982 13.2911H0.0615234V20.0786H5.90997C9.51239 20.0786 11.3131 17.2391 11.3796 14.9548C11.4684 12.2936 9.17844 10.8071 7.19902 9.32063Z" fill="#0B0B0B"></path> <path d="M23.1208 17.971V10.8065C23.1208 7.70107 21.1862 6.88086 18.3846 6.88086H13.4033L13.4257 11.9384H14.248C15.1152 9.7866 16.3603 8.21242 17.6942 8.21242C18.8504 8.21242 19.3621 9.21087 19.3621 10.2532V11.2292C17.494 12.3387 12.5137 13.2699 12.5137 16.6413C12.5137 18.5934 13.8701 20.2124 15.8495 20.2124C17.5614 20.2124 18.74 19.1029 19.3406 17.7947C19.4519 18.8817 20.1629 20.0789 21.7868 20.0789H24.3443V19.1029C23.5221 19.1029 23.1217 18.5486 23.1217 17.972L23.1208 17.971ZM19.2957 16.8615C18.9402 17.372 18.3836 17.9486 17.7167 17.9486C16.7831 17.9486 16.1825 17.2385 16.1825 15.8192C16.1825 14.2003 18.3612 13.158 19.2957 12.3816V16.8625V16.8615Z" fill="#0B0B0B"></path> <path d="M43.0214 5.50518C44.4442 5.50518 45.3338 4.50674 45.3338 3.2209C45.3338 1.93505 44.4442 0.980469 43.0214 0.980469C41.5986 0.980469 40.6865 1.93412 40.6865 3.2209C40.6865 4.50767 41.6426 5.50518 43.0214 5.50518Z" fill="#0B0B0B"></path> <path d="M65.1235 6.88138V7.85742C66.5248 7.85742 66.9243 8.58899 66.2358 10.5635L64.5679 15.0658L62.4332 9.58743C61.9439 8.52274 62.2105 7.85742 63.2339 7.85742V6.88138H52.6277V2.44531H51.6268C51.3378 3.95324 49.7587 6.88138 47.0684 6.88138V7.85742H48.8027V16.974C48.8027 18.5043 49.3144 20.2344 52.2938 20.2344H56.9187V15.2216H56.0964C55.7624 16.3974 55.074 18.7479 53.5838 18.7479C52.7615 18.7479 52.6277 17.8381 52.6277 17.1065V8.27826H56.8747C57.3864 8.27826 57.9196 8.34451 58.1862 8.96597L62.6998 20.1009C61.8326 22.0754 60.3424 22.3852 57.6745 21.565V25.4692C58.3639 25.4692 60.1422 25.4916 60.4537 25.4029C62.2105 24.8925 63.4107 21.4549 63.8999 20.1242L67.7241 9.81045C68.1469 8.6795 68.5024 7.85836 69.2358 7.85836V6.88231H65.1226L65.1235 6.88138Z" fill="#0B0B0B"></path> <path d="M37.8619 17.9703V10.4064C37.8619 8.03349 36.7281 6.61328 34.4821 6.61328C32.5036 6.61328 31.3577 7.98217 30.4793 9.25588V6.87922H25.4092V7.85527C26.2763 7.85527 26.6543 8.38715 26.6543 9.00861V17.9694C26.6543 18.5684 26.2099 19.1003 25.4092 19.1003V20.0764H31.7244V19.1003C30.9237 19.1003 30.4793 18.5684 30.4793 17.9694V10.4652C30.992 9.7859 31.5822 9.0534 32.5691 9.0534C33.5027 9.0534 34.0369 9.80736 34.0369 10.7172V17.9703C34.0369 18.5694 33.5925 19.1013 32.7918 19.1013V20.0773H39.107V19.1013C38.3063 19.1013 37.8619 18.5694 37.8619 17.9703Z" fill="#0B0B0B"></path> <path d="M45.245 17.971V6.88086H40.1748V7.85691C41.042 7.85691 41.4199 8.38879 41.4199 9.01024V17.971C41.4199 18.5701 40.9756 19.102 40.1748 19.102V20.078H46.49V19.102C45.6893 19.102 45.245 18.5701 45.245 17.971Z" fill="#0B0B0B"></path> </g> <defs> <clipPath id="clip0_565_3490"> <rect width="69.1757" height="24.4898" fill="white" transform="translate(0.0615234 0.980469)"></rect> </clipPath> </defs> </svg> </span> <span class="h-full inline-flex items-center justify-center p-2 grid-bg"> <svg width="31" height="26" viewBox="0 0 31 26" fill="none"> <g clip-path="url(#clip0_565_3389)"> <path d="M29.8218 17.0631L28.6996 15.1104L23.2716 18.4163L29.3004 10.7406L30.2119 10.2058L29.9864 9.86699L30.4005 9.33789L28.4981 7.75441L27.6273 8.86399L10.0509 19.1471L16.5494 11.3325L28.6534 4.69782L27.5034 2.47485L20.9107 6.08718L24.1571 2.18556L22.2973 0.546875L14.9908 9.33218L7.73436 13.3118L13.29 5.96727L16.7712 4.1554L15.6657 1.90768L5.52322 7.18724L8.289 3.52733L6.35702 1.98001L0.518555 9.70712L0.609145 9.77944L1.69993 12.0005L8.17253 8.62989L2.27305 16.4274L3.23997 17.202L3.81494 18.3135L10.6296 14.5775L3.12534 23.6026L4.98522 25.2413L5.35868 24.7921L23.462 14.1664L17.4516 21.8212L17.5496 21.903L17.5403 21.9087L18.7864 24.0765L26.7806 19.2061L23.7023 24.1736L25.7656 25.5268L30.6667 17.6188L29.8218 17.0631Z" fill="#0B0B0B"></path> </g> <defs> <clipPath id="clip0_565_3389"> <rect width="30.1481" height="24.9799" fill="white" transform="translate(0.518555 0.546875)"></rect> </clipPath> </defs> </svg> </span> <span class="bg-black 800:w-full font-sans text-18 text-white px-4 inline-flex items-center h-full">
Shop&reg;
</span> </a> <nav class="gap-6 flex pr-6 800:justify-end items-center" role="navigation"> ${items.map((item) => renderTemplate`<a class="uppercase md:hover:underline"${addAttribute(item.url, "href")}>${item.title}</a>`)} </nav> </div> </header>`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/components/Header.astro", void 0);

var jsxRuntime = {exports: {}};

var reactJsxRuntime_production_min = {};

/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredReactJsxRuntime_production_min;

function requireReactJsxRuntime_production_min () {
	if (hasRequiredReactJsxRuntime_production_min) return reactJsxRuntime_production_min;
	hasRequiredReactJsxRuntime_production_min = 1;
var f=requireReact(),k=Symbol.for("react.element"),l=Symbol.for("react.fragment"),m=Object.prototype.hasOwnProperty,n=f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:true,ref:true,__self:true,__source:true};
	function q(c,a,g){var b,d={},e=null,h=null;void 0!==g&&(e=""+g);void 0!==a.key&&(e=""+a.key);void 0!==a.ref&&(h=a.ref);for(b in a)m.call(a,b)&&!p.hasOwnProperty(b)&&(d[b]=a[b]);if(c&&c.defaultProps)for(b in a=c.defaultProps,a) void 0===d[b]&&(d[b]=a[b]);return {$$typeof:k,type:c,key:e,ref:h,props:d,_owner:n.current}}reactJsxRuntime_production_min.Fragment=l;reactJsxRuntime_production_min.jsx=q;reactJsxRuntime_production_min.jsxs=q;
	return reactJsxRuntime_production_min;
}

var hasRequiredJsxRuntime;

function requireJsxRuntime () {
	if (hasRequiredJsxRuntime) return jsxRuntime.exports;
	hasRequiredJsxRuntime = 1;
	{
	  jsxRuntime.exports = requireReactJsxRuntime_production_min();
	}
	return jsxRuntime.exports;
}

var jsxRuntimeExports = requireJsxRuntime();

function CountrySelector({ locale }) {
  const locales = getSupportedLocalesSync();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "select",
    {
      "aria-label": "Country",
      value: locale.pathPrefix || "/",
      onChange: (e) => {
        const next = locales.find(
          (l) => (l.pathPrefix || "/") === e.target.value
        );
        if (!next) return;
        const path = window.location.pathname.replace(
          locale.pathPrefix || "",
          ""
        );
        window.location.href = localizedPath(next, path || "/");
      },
      className: "border border-gray bg-white px-2 py-1 text-14",
      children: locales.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: l.pathPrefix || "/", children: [
        l.flag,
        " ",
        l.label
      ] }, l.country))
    }
  );
}

function Newsletter({
  title = "Join our community newsletter"
}) {
  const [email, setEmail] = reactExports.useState("");
  const [pending, setPending] = reactExports.useState(false);
  const [message, setMessage] = reactExports.useState(null);
  const [done, setDone] = reactExports.useState(false);
  const handleSubmit = reactExports.useCallback(
    async (event) => {
      event.preventDefault();
      setPending(true);
      setMessage(null);
      try {
        const formData = new FormData();
        formData.append("email", email);
        const response = await fetch("/api/newsletter", {
          method: "POST",
          body: formData
        });
        const data = await response.json().catch(() => ({}));
        if (data.success || data.alreadySubscribed) {
          setDone(true);
          setMessage(data.message || "Successfully subscribed!");
          setEmail("");
        } else {
          setMessage(data.message || "Something went wrong. Please try again.");
        }
      } catch {
        setMessage("Something went wrong. Please try again.");
      } finally {
        setPending(false);
      }
    },
    [email]
  );
  if (done) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-black font-medium text-center", children: message || "Successfully subscribed!" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "newsletter-form w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-24 font-sans text-black", children: title }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "relative w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "newsletter-email", className: "sr-only", children: "Email address" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "newsletter-email",
          name: "email",
          type: "email",
          value: email,
          onChange: (e) => setEmail(e.target.value),
          placeholder: "Enter your email",
          required: true,
          disabled: pending,
          className: "w-full !my-0 px-3 py-2 rounded-full border border-black focus:outline-none focus:border-brand-yellow"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "submit",
          disabled: pending || !email,
          className: "!w-[110px] h-[calc(100%-4px)] bg-black absolute bottom-[2px] right-[3px] text-white py-2 px-4 rounded-full hover:bg-gray-800 disabled:opacity-50",
          children: pending ? "..." : "Subscribe"
        }
      ),
      message && !done && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-red-600", children: message })
    ] })
  ] });
}

const $$Astro$1 = createAstro();
const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Footer;
  const { locale } = Astro2.props;
  const socials = [
    { href: "https://github.com/sanity-io", img: "/images/github.svg", alt: "Follow Sanity on GitHub" },
    { href: "https://www.youtube.com/@sanity_io", img: "/images/youtube.svg", alt: "Follow Sanity on YouTube" },
    { href: "https://www.linkedin.com/company/sanity-io", img: "/images/linkedin.svg", alt: "Follow Sanity on LinkedIn" },
    { href: "https://bsky.app/profile/sanity.io", img: "/images/bluesky.svg", alt: "Follow Sanity on Bluesky" },
    { href: "https://x.com/sanity_io", img: "/images/x.svg", alt: "Follow Sanity on X (Twitter)" },
    { href: "https://www.sanity.io/feed/rss", img: "/images/rss.svg", alt: "Subscribe to Sanity RSS feed" },
    { href: "https://snty.link/community", img: "/images/discord.svg", alt: "Join Sanity Discord community" }
  ];
  const footerLinks = [
    { id: "refund", title: "Refund Policy", url: localizedPath(locale, "/policies/refund-policy") },
    { id: "terms", title: "Terms of Service", url: localizedPath(locale, "/policies/terms-of-service") },
    { id: "privacy", title: "Privacy Policy", url: "https://www.sanity.io/legal/privacy", external: true },
    { id: "shopify-privacy", title: "Shopify Privacy Policy", url: "https://www.shopify.com/legal/privacy", external: true }
  ];
  return renderTemplate`${maybeRenderHead()}<footer class="py-1 relative z-20 800:py-0 bg-brand-liteblue h-[calc(100dvh-40px)] 800:h-screen 800:flex 800:flex-col 800:justify-between"> <div class="h-[calc(100%-200px)] 800:h-full"> <div class="h-full flex justify-center items-center p-4"> <div class="grid grid-cols-1 1200:grid-cols-3 items-center justify-between w-full gap-y-10 gap-4 max-w-[1200px] mx-auto"> <div class="flex flex-col 1200:flex-row items-center justify-between gap-4"> <a href="https://sanity.io" class="border inline-block rounded-[30px] border-black p-2 px-4 uppercase 800:hover:bg-black 800:hover:text-white">
Sanity.io
</a> <ul class="flex items-center gap-3"> ${socials.map((s) => renderTemplate`<li> <a class="800:hover:opacity-50 duration-300 inline-block"${addAttribute(s.href, "href")}> <img${addAttribute(s.img, "src")}${addAttribute(s.alt, "alt")}> </a> </li>`)} </ul> </div> <div class="flex justify-center 800:my-10"> <img src="/images/footer-logo.svg" alt="Sanity logo"> </div> <div class="p-4"> <div class="flex flex-col text-center items-center gap-2 max-w-[340px] mx-auto"> ${renderComponent($$result, "Newsletter", Newsletter, { "client:visible": true, "client:component-hydration": "visible", "client:component-path": "@/components/Newsletter", "client:component-export": "default" })} </div> </div> </div> </div> </div> <nav class="footer-menu uppercase text-black p-[20px] flex flex-col 800:flex-row pb-2 800:pb-0 justify-between" role="navigation"> <div class="flex flex-col 800:flex-row p-10 800:px-0 items-center gap-0 800:gap-12 800:py-[24px]"> ${footerLinks.map(
    (item) => item.external ? renderTemplate`<a${addAttribute(item.url, "href")} rel="noopener noreferrer" target="_blank" class="800:hover:underline"> ${item.title} </a>` : renderTemplate`<a${addAttribute(item.url, "href")} class="800:hover:underline">${item.title}</a>`
  )} </div> <div class="flex justify-center 800:justify-end items-center gap-4"> ${renderComponent($$result, "CountrySelector", CountrySelector, { "client:idle": true, "locale": locale, "client:component-hydration": "idle", "client:component-path": "@/components/CountrySelector", "client:component-export": "default" })} <span>Sanity &copy; ${(/* @__PURE__ */ new Date()).getFullYear()}</span> </div> </nav> </footer>`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/components/Footer.astro", void 0);

const $$Analytics = createComponent(($$result, $$props, $$slots) => {
  const gtmId = undefined                             ;
  return renderTemplate`${gtmId}`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/components/Analytics.astro", void 0);

let state = { cart: null, loading: false, initialized: false };
const listeners = /* @__PURE__ */ new Set();
function setState(partial) {
  state = { ...state, ...partial };
  for (const listener of listeners) listener();
}
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function getSnapshot() {
  return state;
}
async function postCart(body) {
  const res = await fetch("/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(await res.text());
  const data = await res.json();
  return data.cart;
}
async function refreshCart() {
  setState({ loading: true });
  try {
    const cart = await postCart({ action: "get" });
    setState({ cart, loading: false, initialized: true });
  } catch {
    setState({ loading: false, initialized: true });
  }
}
async function addLines(lines) {
  setState({ loading: true });
  try {
    const cart = await postCart({ action: "add", lines });
    setState({ cart, loading: false });
  } finally {
    setState({ loading: false });
  }
}
async function updateLine(id, quantity) {
  setState({ loading: true });
  try {
    const cart = await postCart({ action: "update", lines: [{ id, quantity }] });
    setState({ cart, loading: false });
  } finally {
    setState({ loading: false });
  }
}
async function removeLines(ids) {
  setState({ loading: true });
  try {
    const cart = await postCart({ action: "remove", lineIds: ids });
    setState({ cart, loading: false });
  } finally {
    setState({ loading: false });
  }
}
function ensureCartInitialized() {
  if (!state.initialized && !state.loading) {
    void refreshCart();
  }
}

const SERVER_SNAPSHOT = { cart: null, loading: false, initialized: false };
function useCart() {
  const state = reactExports.useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => SERVER_SNAPSHOT
  );
  reactExports.useEffect(() => {
    ensureCartInitialized();
  }, []);
  return {
    cart: state.cart,
    loading: state.loading,
    addLines,
    updateLine,
    removeLines
  };
}

const CATEGORIES = [
  { key: "hats", label: "hats" },
  { key: "clothing", label: "clothing" },
  { key: "accessories", label: "accessories" },
  { key: "goods", label: "goods" }
];
function formatMoney(money) {
  if (!money?.amount) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: money.currencyCode || "USD"
  }).format(Number(money.amount));
}
const PlusIcon = ({ open }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  "svg",
  {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    className: `transition-transform duration-300 transform ${open ? "rotate-45" : ""}`,
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21.5459 11.9991H2.45406", stroke: "black", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 21.545V2.45312", stroke: "black", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
    ]
  }
);
function lineCategory(line) {
  return line.attributes?.find((a) => a.key === "category")?.value?.toLowerCase() ?? "";
}
function CartLineItem({
  line,
  onRemove
}) {
  const { merchandise, quantity } = line;
  const image = merchandise.image;
  const showTitle = merchandise.title && merchandise.title !== "Default Title";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-full min-w-[160px] 800:min-w-[200px] bg-gray-100 relative", children: [
    image?.url && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        alt: merchandise.product.title,
        className: "h-full max-w-[200px] object-contain",
        src: image.url,
        loading: "lazy"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-2 left-2 z-10 px-2 flex gap-2", children: [
      showTitle ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block bg-white text-black px-2", children: merchandise.title }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block bg-white text-black px-2", children: quantity }),
      showTitle && quantity > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block bg-white text-black px-1", children: [
        "(",
        quantity,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "aria-label": "Remove item",
        onClick: () => onRemove(line.id),
        className: "absolute bottom-0 right-0 z-10 w-[30px] h-[30px] 800:hover:bg-brand-red p-2 bg-black text-white",
        children: "x"
      }
    )
  ] });
}
function CategoryRow({
  label,
  lines,
  onRemove
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-1/4 inline-flex bg-brand-yellow w-full justify-start items-center relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-0 left-0 px-1 z-10 text-white bg-black uppercase", children: [
      label,
      " (",
      lines.length,
      ")"
    ] }),
    lines.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "relative flex flex-row h-full overflow-x-scroll gap-2", children: lines.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CartLineItem, { line, onRemove }) }, line.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: `/collections/all?category=${label}`,
        className: "uppercase w-full h-full hover:border-black border border-transparent inline-flex items-center justify-center",
        children: [
          "Select ",
          label
        ]
      }
    )
  ] });
}
function CheckoutBar({ cart }) {
  const total = cart?.totalQuantity ?? 0;
  const hasDiscount = cart?.discountCodes?.some((c) => c.applicable);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href: cart?.checkoutUrl || "#",
      className: "group absolute bottom-0 left-0 z-20 w-full h-[40px] bg-black flex justify-between items-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white md:group-hover:text-brand-yellow py-2 px-[20px] inline-flex", children: [
          "Total (",
          total,
          "): ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: hasDiscount && cart?.cost?.totalAmount ? formatMoney(cart.cost.totalAmount) : formatMoney(cart?.cost?.subtotalAmount) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-right md:group-hover:text-brand-yellow font-sans font-bold capitalize text-16 py-2 px-[20px]", children: "checkout" })
      ]
    }
  );
}
function Cart() {
  const { cart, removeLines } = useCart();
  const [collapsible, setCollapsible] = reactExports.useState(false);
  const [collapsed, setCollapsed] = reactExports.useState(false);
  const [collapsedMobile, setCollapsedMobile] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const path = window.location.pathname;
    const secondary = path.includes("/collections/") || path.includes("/pages/");
    setCollapsible(secondary);
    setCollapsed(secondary);
    setCollapsedMobile(true);
  }, []);
  const handleRemove = (id) => void removeLines([id]);
  const linesByCategory = (key) => cart?.lines?.nodes.filter((line) => lineCategory(line) === key) ?? [];
  const total = cart?.totalQuantity ?? 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: [
        "grid-bg w-full overflow-hidden 800:w-1/3 800:absolute order-0 800:order-2 right-0 bottom-0 duration-300 transition-all ease-in-out min-h-[40px] h-[40px] block bg-brand-yellow",
        collapsed ? "800:h-[80px] 800:min-h-[80px]" : "800:h-dvh",
        collapsedMobile ? "" : "h-[calc(100dvh-80px)] z-[1000]"
      ].join(" "),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: `p-2 px-[20px] h-[40px] w-full hidden 800:flex cursor-pointer justify-between items-center bg-brand-yellow ${collapsible ? "" : "!hidden"}`,
            onClick: () => collapsible && setCollapsed(!collapsed),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Cart" }),
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "(",
                  total,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(PlusIcon, { open: !collapsed })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "p-2 h-[40px] w-full flex 800:hidden cursor-pointer justify-between items-center bg-brand-yellow",
            onClick: () => setCollapsedMobile(!collapsedMobile),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                "Cart (",
                total,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(PlusIcon, { open: !collapsedMobile })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: [
              "p-[20px] flex-col gap-4 hidden",
              collapsed ? "800:!hidden" : "800:flex",
              // Reserve the bottom 40px for the checkout bar, plus the toggle
              // (another 40px) when the cart is collapsible.
              collapsible ? "800:h-[calc(100%-80px)]" : "800:h-[calc(100%-40px)]",
              collapsedMobile ? "" : "!flex h-[calc(100%-80px)]"
            ].join(" "),
            children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              CategoryRow,
              {
                label: c.label,
                lines: linesByCategory(c.key),
                onRemove: handleRemove
              },
              c.key
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CheckoutBar, { cart })
      ]
    }
  );
}

const $$Astro = createAstro();
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  const { title = "Squigglemart", description, locale, fullWidth = false } = Astro2.props;
  const mainWidth = fullWidth ? "800:w-full" : "800:w-2/3";
  return renderTemplate`<html${addAttribute(locale.language.toLowerCase(), "lang")}> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" type="image/png" href="/images/favicon.png"><title>${title}</title>${description && renderTemplate`<meta name="description"${addAttribute(description, "content")}>`}${renderComponent($$result, "Analytics", $$Analytics, {})}${renderHead()}</head> <body class="font-mono text-black"> <div class="flex flex-wrap"> <main${addAttribute(`w-full 800:min-h-screen bg-gray-100 relative ${mainWidth}`, "class")}> ${renderSlot($$result, $$slots["default"])} </main> <div class="w-full relative flex flex-col sticky z-30 bottom-0"> ${renderComponent($$result, "Header", $$Header, { "locale": locale })} ${renderComponent($$result, "Cart", Cart, { "client:load": true, "client:component-hydration": "load", "client:component-path": "@/components/cart/Cart", "client:component-export": "default" })} </div> </div> <div class="relative z-20"> ${renderComponent($$result, "Footer", $$Footer, { "locale": locale })} </div> </body></html>`;
}, "/Users/kevin.green/Sites/swag-store/apps/storefront/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout as $, addLines as a, jsxRuntimeExports as j };
