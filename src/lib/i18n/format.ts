import { htmlLang, type Locale } from "./config";

export function fill(
  text: string,
  values: Record<string, string | number>
): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}

export function number(value: number, locale: Locale): string {
  return new Intl.NumberFormat(htmlLang(locale)).format(value);
}

export function date(value: string, locale: Locale): string {
  return new Intl.DateTimeFormat(htmlLang(locale), {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function megabytes(bytes: number, locale: Locale): string {
  return `${number(Math.round(bytes / 1_000_000), locale)} MB`;
}
