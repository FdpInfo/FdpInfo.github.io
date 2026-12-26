import { SKIES, type Option, type Sky, type Values } from "./catalog";

const KEY = "fdp-sky";

export type Chosen = { sky: Sky; values: Record<string, Values>; dyed: boolean };

function fits({ range, choices }: Option, value: unknown): value is number {
  if (typeof value !== "number") return false;
  if (range) return value >= range.min && value <= range.max;
  return Number.isInteger(value) && value >= 0 && value < (choices?.length ?? 2);
}

export function savedSky(): Chosen | null {
  try {
    const { sky: chosen, values = {}, dyed } = JSON.parse(window.localStorage.getItem(KEY)!);
    const known = SKIES.map(({ id, options }) => {
      const kept = options
        .map((option) => [option, values[id]?.[option.id]] as const)
        .filter(([option, value]) => fits(option, value));
      return [id, Object.fromEntries(kept.map(([option, value]) => [option.id, value]))];
    });
    return {
      sky: SKIES.find(({ id }) => id === chosen) ?? SKIES[0],
      values: Object.fromEntries(known),
      dyed: dyed === true,
    };
  } catch {
    return null;
  }
}

export function keepSky({ sky, values, dyed }: Chosen) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ sky: sky.id, values, dyed }));
  } catch {}
}
