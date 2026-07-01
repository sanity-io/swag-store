globalThis.process ??= {}; globalThis.process.env ??= {};
const FALLBACK_LOCALES = [
  {
    language: "EN",
    country: "US",
    pathPrefix: "",
    currency: "USD",
    label: "United States",
    flag: "🇺🇸"
  },
  {
    language: "EN",
    country: "CA",
    pathPrefix: "/en-ca",
    currency: "CAD",
    label: "Canada",
    flag: "🇨🇦"
  },
  {
    language: "EN",
    country: "GB",
    pathPrefix: "/en-gb",
    currency: "GBP",
    label: "United Kingdom",
    flag: "🇬🇧"
  }
];
function getSupportedLocalesSync() {
  return FALLBACK_LOCALES;
}
function getLocaleFromPathname(pathname) {
  const first = pathname.split("/").filter(Boolean)[0]?.toLowerCase() ?? "";
  if (first.includes("-")) {
    const match = FALLBACK_LOCALES.find(
      (l) => l.pathPrefix.toLowerCase() === `/${first}`
    );
    if (match) return match;
  }
  return FALLBACK_LOCALES[0];
}
function localizedPath(locale, path) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!locale.pathPrefix) return normalized === "/" ? "/" : normalized;
  if (normalized === "/") return locale.pathPrefix;
  return `${locale.pathPrefix}${normalized}`;
}

export { getSupportedLocalesSync as a, getLocaleFromPathname as g, localizedPath as l };
