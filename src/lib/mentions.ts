import { MODULES } from "./client-data";

const CLEAR = new Set([
  "Aimbot",
  "Ambience",
  "Backtrack",
  "Blink",
  "Breadcrumbs",
  "Chams",
  "Criticals",
  "Crosshair",
  "Disabler",
  "Extinguish",
  "Flight",
  "Fucker",
  "Glint",
  "Jesus",
  "Nuker",
  "Scaffold",
  "Spider",
  "Tracers",
  "Trajectories",
  "Velocity",
]);
const LOOSE = ["HUD", "Target"];

const names = MODULES.map(({ name }) => name).sort((a, b) => b.length - a.length);
const common = names.filter(
  (name) => LOOSE.includes(name) || (/^[A-Z][a-z]+$/.test(name) && !CLEAR.has(name))
);
const own = names.filter((name) => !common.includes(name));
const first = common.filter((name) => !LOOSE.includes(name));
const NAMES = new RegExp(
  `(^|[^\\w-])(${own.join("|")})(?![\\w-])|^()(${first.join("|")})(?= )|(^|[^\\w-])(${common.join("|")})(?= [Mm]odule)`,
  "g"
);
const EVERY = new RegExp(`(^|[^\\w-])(${names.join("|")})(?![\\w-])`, "g");
const LIST = /^New modules?: /;
const MODES = /\bmodes?: /;

export type Part = { text: string; module?: string };

export function mentions(text: string): Part[] {
  const modes = MODES.exec(text);
  const end = modes ? modes.index : text.length;
  const parts: Part[] = [];
  let last = 0;
  for (const match of text.matchAll(LIST.test(text) ? EVERY : NAMES)) {
    const found = match[2] ?? match[4] ?? match[6];
    const start = match.index + match[0].length - found.length;
    if (start >= end) break;
    if (start > last) parts.push({ text: text.slice(last, start) });
    parts.push({ text: found, module: found });
    last = start + found.length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
