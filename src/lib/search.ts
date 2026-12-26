import type { Messages } from "@/messages";
import {
  CLIENT_ISSUE_NEW,
  CLIENT_RELEASES,
  CLIENT_REPO,
  DISCORD,
} from "./links";

type Key = keyof Messages["common"]["targets"];

export type Target = { key: Key; href: string; words: string };

export const PAGES: Target[] = [
  { key: "home", href: "/", words: "start landing main inicio início" },
  { key: "download", href: "/download/", words: "get baixar descargar скачать 下载 jar zip forge inject lunar sha256 checksum latest build" },
  { key: "modules", href: "/modules/", words: "list all hacks cheats features combat movement visual lista" },
  { key: "changelogs", href: "/changelogs/", words: "updates versions notes releases history known issues bugs novidades novedades" },
  { key: "julia", href: "/julia/", words: "visual mod skies weapons trails hud visuals" },
  { key: "zavz", href: "/zavz/", words: "injector inject injetor inyector lunar badlion jar windows exe load dll инжектор 注入" },
  { key: "juliaChangelogs", href: "/julia/changelogs/", words: "julia updates versions notes releases history novidades novedades" },
  { key: "zavzChangelogs", href: "/zavz/changelogs/", words: "zavz injector updates versions notes releases history novidades novedades" },
  { key: "community", href: "/community/", words: "discord github help team staff support" },
  { key: "donate", href: "/donate/", words: "support money doar donar" },
  { key: "privacy", href: "/privacy/", words: "gdpr data cookies legal" },
  { key: "tos", href: "/tos/", words: "legal rules agreement" },
  { key: "terms", href: "/terms/", words: "conditions legal rules agreement" },
  { key: "refund", href: "/refund/", words: "money back legal" },
];

export const SECTIONS: Target[] = [
  { key: "install", href: "/#install", words: "setup guide steps instalar установить 安装" },
  { key: "themes", href: "/#themes", words: "colors cores colores цвета 主题" },
  { key: "capes", href: "/#capes", words: "cape manager capa плащ 披风" },
  { key: "video", href: "/#video", words: "gameplay skywars demo" },
  { key: "questions", href: "/#questions", words: "faq help duvidas dudas ban antivirus" },
];

export const LINKS: Target[] = [
  { key: "discord", href: DISCORD, words: "chat community invite" },
  { key: "source", href: CLIENT_REPO, words: "github repo open source code" },
  { key: "releases", href: CLIENT_RELEASES, words: "github downloads tags versions" },
  { key: "bug", href: CLIENT_ISSUE_NEW, words: "github issue problem error" },
];

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[\s_-]+/g, "");
}

export function score(query: string, label: string, words = ""): number {
  const name = normalize(label);
  if (name === query) return 5;
  if (name.startsWith(query)) return 4;
  if (name.includes(query)) return 3;
  return normalize(words).includes(query) ? 1 : 0;
}
