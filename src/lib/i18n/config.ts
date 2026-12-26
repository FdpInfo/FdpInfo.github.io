export const LOCALES = [
  { code: "en", label: "English", lang: "en" },
  { code: "pt", label: "Português", lang: "pt-BR" },
  { code: "es", label: "Español", lang: "es" },
  { code: "ru", label: "Русский", lang: "ru" },
  { code: "zh", label: "中文", lang: "zh-CN" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_KEY = "fdp-locale";
export const TRANSLATED = LOCALES.filter(({ code }) => code !== DEFAULT_LOCALE);

export function parseLocale(value: string | null | undefined): Locale | null {
  if (!value) return null;
  const code = value.toLowerCase().slice(0, 2);
  if (code === "cn") return "zh";
  return LOCALES.find((item) => item.code === code)?.code ?? null;
}

export function htmlLang(locale: Locale): string {
  return LOCALES.find((item) => item.code === locale)!.lang;
}

export function localePath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || locale === DEFAULT_LOCALE) return path;
  return `/${locale}${path}`;
}

export function barePath(path: string): string {
  const match = path.match(/^\/([a-z]{2})(?=\/|$)(.*)$/);
  if (!match || !TRANSLATED.some(({ code }) => code === match[1])) return path;
  return match[2] || "/";
}

export function pathLocale(path: string): Locale {
  return (
    TRANSLATED.find(({ code }) => path.startsWith(`/${code}/`))?.code ??
    DEFAULT_LOCALE
  );
}
