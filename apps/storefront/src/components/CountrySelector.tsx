import {getSupportedLocalesSync, localizedPath, type I18nLocale} from '@/lib/i18n';

type Props = {
  locale: I18nLocale;
};

export default function CountrySelector({locale}: Props) {
  const locales = getSupportedLocalesSync();

  return (
    <select
      aria-label="Country"
      value={locale.pathPrefix || '/'}
      onChange={(e) => {
        const next = locales.find(
          (l) => (l.pathPrefix || '/') === e.target.value,
        );
        if (!next) return;
        const path = window.location.pathname.replace(
          locale.pathPrefix || '',
          '',
        );
        window.location.href = localizedPath(next, path || '/');
      }}
      className="border border-gray bg-white px-2 py-1 text-14"
    >
      {locales.map((l) => (
        <option key={l.country} value={l.pathPrefix || '/'}>
          {l.flag} {l.label}
        </option>
      ))}
    </select>
  );
}
