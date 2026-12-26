import { themeByName } from "@/lib/client-data";
import { themeVars } from "@/lib/theme";
import type { Pair } from "./catalog";

const KEYS = ["--c1", "--c2"] as const;

export function colorsOf(theme: string): Pair {
  const vars = themeVars(themeByName(theme)!);
  return KEYS.map((key) => vars[key]) as Pair;
}

export function colorsNow(): Pair {
  const style = getComputedStyle(document.documentElement);
  return KEYS.map((key) => {
    const value = style.getPropertyValue(key).trim();
    if (value.startsWith("#")) return value;
    const parts = (value.match(/[\d.]+/g) ?? []).slice(0, 3);
    return `#${parts.map((part) => Math.round(Number(part)).toString(16).padStart(2, "0")).join("")}`;
  }) as Pair;
}
