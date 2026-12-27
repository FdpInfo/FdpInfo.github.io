import type { Messages } from "@/messages";
import { DISCORD, JULIA_OFFICIAL, ZAVZ_OFFICIAL } from "./links";
import { PRODUCTS, type ProductKey } from "./products";

type Key = keyof Messages["common"]["targets"];

export type Target = { key: Key; href: string; words: string };

const HASH = "sha256 checksum hash verify original virus verificar conferir проверка 校验";
const NOTES = "updates versions notes releases history novidades novedades новое 更新";
const STEPS = "setup guide steps how to use instalar usar установить 安装 使用";
const HELP = "troubleshooting problem error faq support duvidas dudas ошибка 问题";

function repo(product: ProductKey): Target[] {
  const { repo: source, releases, bug } = PRODUCTS[product];
  return [
    { key: "source", href: source, words: "github repo repository open code" },
    { key: "releases", href: releases, words: "github downloads tags versions" },
    { key: "bug", href: bug, words: "github issue problem error" },
  ];
}

export const PLACES: Record<ProductKey, Target[]> = {
  fdp: [
    { key: "home", href: "/", words: "start landing main inicio início" },
    { key: "download", href: "/download/", words: "get baixar descargar скачать 下载 jar zip forge inject lunar latest build" },
    { key: "modules", href: "/modules/", words: "list all hacks cheats features combat movement visual lista options settings values opções opciones настройки 选项 设置" },
    { key: "changelogs", href: "/changelogs/", words: `${NOTES} known issues bugs` },
    { key: "install", href: "/#install", words: `${STEPS} forge inject lunar java` },
    { key: "check", href: "/download/#check", words: HASH },
    { key: "themes", href: "/#themes", words: "colors cores colores цвета 主题" },
    { key: "hud", href: "/#hud", words: "hud designer editor layout elements arraylist scoreboard watermark keystrokes редактор 编辑器" },
    { key: "capes", href: "/#capes", words: "cape manager skin capa плащ 披风" },
    { key: "video", href: "/#video", words: "gameplay skywars demo" },
    { key: "questions", href: "/#questions", words: `${HELP} ban antivirus` },
    ...repo("fdp"),
  ],
  julia: [
    { key: "home", href: "/julia/", words: "visual mod visuals" },
    { key: "download", href: "/julia/#download", words: "get baixar descargar скачать 下载 jar latest build" },
    { key: "features", href: "/julia/#changes", words: "weapons cosmetics wings glasses halos capes trails arrows pearls block outline music spotify particles hud menu presets motion blur musica flechas contorno музыка 音乐 asas oculos alas gafas крылья очки 翅膀 眼镜" },
    { key: "skies", href: "/julia/#skies", words: "sky dynamic shader background black hole aurora night synthwave ceu cielo небо 天空" },
    { key: "changelogs", href: "/julia/changelogs/", words: NOTES },
    { key: "install", href: "/julia/#install", words: `${STEPS} forge lunar` },
    { key: "check", href: "/julia/#check", words: HASH },
    { key: "help", href: "/julia/#help", words: HELP },
    { key: "official", href: JULIA_OFFICIAL, words: "lucas lima" },
    ...repo("julia"),
  ],
  zavz: [
    { key: "home", href: "/zavz/", words: "injector inject injetor inyector lunar badlion windows exe load dll инжектор 注入" },
    { key: "download", href: "/zavz/#download", words: "get baixar descargar скачать 下载 exe installer portable instalador" },
    { key: "features", href: "/zavz/#features", words: "watcher auto detect process nickname" },
    { key: "changelogs", href: "/zavz/changelogs/", words: NOTES },
    { key: "install", href: "/zavz/#install", words: `${STEPS} try demo lunar julia inject` },
    { key: "check", href: "/zavz/#check", words: HASH },
    { key: "help", href: "/zavz/#help", words: `${HELP} antivirus macos linux` },
    { key: "official", href: ZAVZ_OFFICIAL, words: "lucas lima" },
    ...repo("zavz"),
  ],
};

export const PAGES: Target[] = [
  { key: "community", href: "/community/", words: "discord github team staff" },
  { key: "discord", href: DISCORD, words: "chat community invite help" },
  { key: "support", href: "/#support", words: "donate donation money star follow doar donar contribute 捐赠" },
  { key: "privacy", href: "/privacy/", words: "gdpr data cookies legal" },
  { key: "tos", href: "/tos/", words: "legal rules agreement" },
  { key: "terms", href: "/terms/", words: "conditions legal rules agreement" },
  { key: "refund", href: "/refund/", words: "money back legal" },
];

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[\s_-]+/g, "");
}

function mentions(query: string, text: string): number {
  if (/\p{Script=Han}/u.test(query)) return normalize(text).includes(query) ? 1 : 0;
  const words = text.split(/[^\p{L}\p{N}.]+/u).map(normalize);
  if (words.includes(query)) return 2;
  return words.some((_, index) => words.slice(index).join("").startsWith(query)) ? 1 : 0;
}

export function score(query: string, label: string, words = ""): number {
  const name = normalize(label);
  if (name === query) return 5;
  if (name.startsWith(query)) return 4;
  if (name.includes(query)) return 3;
  return words ? mentions(query, words) : 0;
}
