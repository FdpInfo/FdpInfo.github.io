import type { Metadata } from "next";
import type { Messages } from "@/messages";
import { asset } from "./asset";
import { LOCALES, htmlLang, localePath, type Locale } from "./i18n/config";
import { loadMessages } from "./i18n/load";
import { SITE } from "./links";

export type PageName = keyof Messages["meta"];

export const PATHS: Record<PageName, string> = {
  home: "/",
  download: "/download/",
  modules: "/modules/",
  changelogs: "/changelogs/",
  community: "/community/",
  julia: "/julia/",
  donate: "/donate/",
  privacy: "/privacy/",
  tos: "/tos/",
  terms: "/terms/",
  refund: "/refund/",
};

const OPEN_GRAPH_LOCALE: Record<Locale, string> = {
  en: "en_US",
  pt: "pt_BR",
  es: "es_ES",
  ru: "ru_RU",
  zh: "zh_CN",
};

export function pageUrl(path: string, locale: Locale): string {
  return `${SITE}${asset(localePath(path, locale))}`;
}

export function alternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(
      LOCALES.map(({ code }) => [htmlLang(code), pageUrl(path, code)])
    ),
    "x-default": pageUrl(path, "en"),
  };
}

export async function pageMetadata(
  page: PageName,
  locale: Locale
): Promise<Metadata> {
  const { meta } = await loadMessages(locale, ["meta"]);
  const { title, description } = meta[page];
  const url = pageUrl(PATHS[page], locale);
  const image = {
    url: asset(page === "julia" ? "/media/julia/og.jpg" : "/media/og.jpg"),
    width: 1200,
    height: 630,
    alt: title,
  };
  return {
    title,
    description,
    alternates: { canonical: url, languages: alternates(PATHS[page]) },
    openGraph: {
      title,
      description,
      url,
      siteName: "FDP Client",
      type: "website",
      locale: OPEN_GRAPH_LOCALE[locale],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

export function clientJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "FDP Client",
        description,
        inLanguage: LOCALES.map(({ lang }) => lang),
      },
      {
        "@type": "SoftwareApplication",
        name: "FDP Client",
        url: `${SITE}/`,
        downloadUrl: `${SITE}/download/`,
        applicationCategory: "GameApplication",
        operatingSystem: "Windows, macOS, Linux",
        softwareRequirements: "Minecraft 1.8.9",
        image: `${SITE}${asset("/media/og.jpg")}`,
        description,
        license: "https://www.gnu.org/licenses/gpl-3.0.html",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  };
}

export function juliaJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Julia",
    url: `${SITE}/julia/`,
    downloadUrl: `${SITE}/julia/`,
    applicationCategory: "GameApplication",
    operatingSystem: "Windows, macOS, Linux",
    softwareRequirements: "Minecraft 1.8.9 with Forge or Lunar Client",
    image: `${SITE}${asset("/media/julia/og.jpg")}`,
    description,
    author: {
      "@type": "Person",
      name: "Lucas Lima (Zywl)",
      url: "https://lucas-lima.xyz",
    },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}
