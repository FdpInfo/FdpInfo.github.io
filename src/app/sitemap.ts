import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n/config";
import { PATHS, alternates, pageUrl, type PageName } from "@/lib/seo";

export const dynamic = "force-static";

const PRIORITY: Record<PageName, number> = {
  home: 1,
  download: 0.9,
  modules: 0.8,
  julia: 0.8,
  zavz: 0.8,
  changelogs: 0.7,
  juliaChangelogs: 0.6,
  zavzChangelogs: 0.6,
  community: 0.6,
  donate: 0.3,
  privacy: 0.2,
  tos: 0.2,
  terms: 0.2,
  refund: 0.2,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return (Object.keys(PATHS) as PageName[]).flatMap((page) =>
    LOCALES.map(({ code }) => ({
      url: pageUrl(PATHS[page], code),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: PRIORITY[page],
      alternates: { languages: alternates(PATHS[page]) },
    }))
  );
}
