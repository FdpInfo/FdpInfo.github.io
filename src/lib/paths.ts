import type { Messages } from "@/messages";

export type PageName = keyof Messages["meta"];

export const PATHS: Record<PageName, string> = {
  home: "/",
  download: "/download/",
  modules: "/modules/",
  changelogs: "/changelogs/",
  community: "/community/",
  julia: "/julia/",
  zavz: "/zavz/",
  juliaChangelogs: "/julia/changelogs/",
  zavzChangelogs: "/zavz/changelogs/",
  donate: "/donate/",
  privacy: "/privacy/",
  tos: "/tos/",
  terms: "/terms/",
  refund: "/refund/",
};

export function knownPath(path: string): string {
  const full = path.endsWith("/") ? path : `${path}/`;
  return Object.values(PATHS).includes(full) ? full : "/";
}
