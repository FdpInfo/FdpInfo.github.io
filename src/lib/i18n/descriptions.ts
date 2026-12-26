import type { Locale } from "./config";

export type Descriptions = Record<string, string>;

const LOADERS: Record<Locale, () => Promise<{ default: Descriptions }>> = {
  en: () => import("@/data/descriptions/en.json"),
  pt: () => import("@/data/descriptions/pt.json"),
  es: () => import("@/data/descriptions/es.json"),
  ru: () => import("@/data/descriptions/ru.json"),
  zh: () => import("@/data/descriptions/zh.json"),
};

export async function loadDescriptions(locale: Locale): Promise<Descriptions> {
  return (await LOADERS[locale]()).default;
}
