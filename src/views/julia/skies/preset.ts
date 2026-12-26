import type { Option, Pair, Sky, Values } from "./catalog";

const PREFIX = "FVP2-";
const SECTION = "dynamic-skies";
const OTHERS = [
  "target-aura",
  "hit-effect",
  "kill-effects",
  "landing-impact",
  "trails",
  "weapons",
  "glow",
  "particles",
  "ambience",
  "motion-blur",
  "ui",
  "misc",
];

export const canPack = () => typeof CompressionStream === "function";

function valueOf({ range, choices }: Option, value: number) {
  if (range) return value;
  return choices ? choices[value].id : value === 1;
}

export function presetOf(sky: Sky, values: Values, colors: Pair | null): string {
  const preset: Record<string, unknown> = { $name: sky.name };
  for (const section of OTHERS) preset[`${section}.enabled`] = false;
  preset[`${SECTION}.enabled`] = true;
  preset[`${SECTION}.style`] = sky.id.replaceAll("_", "-");
  for (const option of sky.options) {
    const value = values[option.id] ?? option.value;
    if (value !== option.value) preset[`${SECTION}.${option.id}`] = valueOf(option, value);
  }
  if (colors) {
    const stops = colors.map((color) => `${color.toUpperCase()}FF`);
    preset[`${SECTION}.${sky.id}.colorSource`] = "custom";
    preset[`${SECTION}.${sky.id}.color`] = { mode: "gradient", color: stops[0], stops, speed: 0 };
  }
  return JSON.stringify(preset);
}

export async function presetCode(preset: string): Promise<string> {
  const packed = new Blob([preset])
    .stream()
    .pipeThrough(new CompressionStream("deflate"));
  const bytes = new Uint8Array(await new Response(packed).arrayBuffer());
  const text = btoa(String.fromCharCode(...bytes));
  return PREFIX + text.replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}
