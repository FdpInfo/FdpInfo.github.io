import data from "@/data/client.json";
import type { Theme } from "./theme";

export const CATEGORIES = [
  "combat",
  "movement",
  "player",
  "visual",
  "exploit",
  "other",
  "client",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Module = {
  name: string;
  category: Category;
  group: string;
  options: number;
};

export const MODULES = data.modules as Module[];
export const THEMES = data.themes as Theme[];
export const CAPES = data.capes;
export const OPTION_COUNT = MODULES.reduce((sum, { options }) => sum + options, 0);

export function modulesIn(category: Category): Module[] {
  return MODULES.filter((module) => module.category === category);
}

export function themeByName(name: string): Theme | undefined {
  return THEMES.find((theme) => theme.name === name);
}
