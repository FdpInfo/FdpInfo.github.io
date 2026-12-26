import type { PanelData } from "@/gui/ClickGui";
import { LIVE } from "@/gui/live";
import { CATEGORIES, modulesIn } from "@/lib/client-data";

const QUIET = new Set([
  "ChineseHat",
  "FireFlies",
  "JumpCircle",
  "NoRender",
  "SmoothCamera",
]);

export const HERO_PANELS: PanelData[] = CATEGORIES.map((category) => {
  const names = LIVE[category].filter((name) => !QUIET.has(name));
  return { category, names, more: modulesIn(category).length - names.length };
});

export const HERO_MODULES = HERO_PANELS.flatMap(({ names }) => names);
