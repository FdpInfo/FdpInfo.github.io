export type Theme = {
  name: string;
  from: string;
  to: string;
  animated: boolean;
};

const DARK = "#0d0c0e";
const LIGHT = "#e8e4e1";
const PANEL = "#1d1c1f";
const WHITE = "#ffffff";

export const THEME_KEY = "fdp-look";
export const DEFAULT_THEME = "Purplin";

export const CYCLE = [
  DEFAULT_THEME,
  "Amin",
  "Cyber",
  "Quepal",
  "Venom",
  "Lava",
  "Fire",
  "SinCityRed",
  "Amethyst",
] as const;

export function stay(theme: string): number {
  return theme === DEFAULT_THEME ? 9000 : 6000;
}

export type Rgb = [number, number, number];

function rgb(hex: string): Rgb {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
}

function hex(color: Rgb): string {
  return `#${color.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}`;
}

function mix(a: string, b: string, amount: number): string {
  const [x, y] = [rgb(a), rgb(b)];
  return hex(x.map((n, i) => n + (y[i] - n) * amount) as Rgb);
}

export function luminance(color: string): number {
  const [r, g, b] = rgb(color).map((n) => {
    const value = n / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

export function hue(color: string): { h: number; s: number } {
  const [r, g, b] = rgb(color).map((n) => n / 255);
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  if (!delta) return { h: 0, s: 0 };
  const h =
    max === r
      ? ((g - b) / delta) % 6
      : max === g
        ? (b - r) / delta + 2
        : (r - g) / delta + 4;
  return { h: (h * 60 + 360) % 360, s: delta / max };
}

function readable(color: string, background: string, target: string, steps = 20): string {
  for (let step = 0; step <= steps; step++) {
    const candidate = mix(color, target, step / steps);
    if (contrast(candidate, background) >= 4.6) return candidate;
  }
  return target;
}

function weight(color: string): number {
  const seen = Math.min(contrast(color, DARK), 5) / 5;
  const pale = luminance(color) > 0.72 ? 0.35 : 0;
  return seen + hue(color).s * 0.9 - pale;
}

export function mainColor(theme: Pick<Theme, "from" | "to">): string {
  return weight(theme.from) >= weight(theme.to) - 0.12 ? theme.from : theme.to;
}

export function themeVars(theme: Theme): Record<string, string> {
  const c1 = mainColor(theme);
  const c2 = c1 === theme.from ? theme.to : theme.from;
  const on = !theme.animated && contrast(WHITE, c1) >= 3.4 ? WHITE : DARK;
  const top = on === WHITE ? readable(c1, WHITE, "#000000", 100) : c1;
  return {
    "--c1": c1,
    "--c2": c2,
    "--c1-top": top,
    "--c1-low": mix(c1, "#000000", on === WHITE ? 0.3 : 0.12),
    "--on": on,
    "--ink-on-dark": readable(c1, PANEL, WHITE),
    "--ink-2-on-dark": readable(c2, PANEL, WHITE),
    "--ink-on-light": readable(c1, LIGHT, "#000000"),
  };
}

export function skyColor(color: string): Rgb {
  const channels = rgb(color).map((n) => n / 255) as Rgb;
  const top = Math.max(...channels, 0.01);
  const full = channels.map((n) => n / top) as Rgb;
  const light = 0.2126 * full[0] + 0.7152 * full[1] + 0.0722 * full[2];
  return full.map((n) => n * Math.min(1, 0.5 / light)) as Rgb;
}
