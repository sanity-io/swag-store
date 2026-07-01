export interface I18nLocale {
  language: string;
  country: string;
  pathPrefix: string;
  currency: string;
  label: string;
  flag: string;
}

const FALLBACK_LOCALES: I18nLocale[] = [
  {
    language: 'EN',
    country: 'US',
    pathPrefix: '',
    currency: 'USD',
    label: 'United States',
    flag: '🇺🇸',
  },
  {
    language: 'EN',
    country: 'CA',
    pathPrefix: '/en-ca',
    currency: 'CAD',
    label: 'Canada',
    flag: '🇨🇦',
  },
  {
    language: 'EN',
    country: 'GB',
    pathPrefix: '/en-gb',
    currency: 'GBP',
    label: 'United Kingdom',
    flag: '🇬🇧',
  },
];

export function getSupportedLocalesSync(): I18nLocale[] {
  return FALLBACK_LOCALES;
}

export function getLocaleFromPathname(pathname: string): I18nLocale {
  const first = pathname.split('/').filter(Boolean)[0]?.toLowerCase() ?? '';
  if (first.includes('-')) {
    const match = FALLBACK_LOCALES.find(
      (l) => l.pathPrefix.toLowerCase() === `/${first}`,
    );
    if (match) return match;
  }
  return FALLBACK_LOCALES[0];
}

export function localizedPath(locale: I18nLocale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!locale.pathPrefix) return normalized === '/' ? '/' : normalized;
  if (normalized === '/') return locale.pathPrefix;
  return `${locale.pathPrefix}${normalized}`;
}
