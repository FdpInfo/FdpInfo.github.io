import type { Pair } from "../catalog";
import { RAD, colorOf, mixed, type Rgb } from "./math";

export type Light = { fog: Rgb; water: Rgb; faces: Rgb[]; glow: Rgb; lamp: number };

type Source = {
  yaw: number;
  pitch: number;
  key: (a: Rgb, b: Rgb) => Rgb;
  power: number;
  fill: (a: Rgb, b: Rgb) => Rgb;
  base: number;
  day?: boolean;
};

const BLACK: Rgb = [0, 0, 0];
const WARM: Rgb = [1, 0.72, 0.38];
const WAYS: Rgb[] = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];

const shade = (color: Rgb, amount: number) => color.map((value) => value * amount) as Rgb;
const rgb = (hex: number) => [16, 8, 0].map((shift) => ((hex >> shift) & 255) / 255) as Rgb;
const first = (a: Rgb) => a;
const last = (a: Rgb, b: Rgb) => b;
const middle = (a: Rgb, b: Rgb) => mixed(a, b, 0.5);

const HORIZONS: Record<string, (a: Rgb, b: Rgb) => Rgb> = {
  black_hole: () => rgb(0x030204),
  aurora_night: (a) => mixed(rgb(0x05101c), a, 0.06),
  the_watcher: (a, b) => shade(b, 0.86),
  liquid_vortex: (a, b) => mixed(rgb(0x030104), middle(a, b), 0.15),
  anime_sky: () => rgb(0xa0d4ff),
  molten_marble: (a) => mixed(BLACK, a, 0.3),
  code_rain: (a) => mixed(rgb(0x010402), a, 0.1),
  golden_hour: (a) => mixed(rgb(0xff9e59), a, 0.4),
  neon_lotus: (a, b) => mixed(rgb(0x05030c), middle(a, b), 0.12),
  firefall: (a) => mixed(rgb(0x100302), a, 0.25),
  void_rift: (a) => mixed(rgb(0x08030f), a, 0.2),
  cherry_blossom: () => rgb(0xffd6c8),
  kaleidoscope: (a, b) => mixed(rgb(0x060310), middle(a, b), 0.16),
};

const SOURCES: Record<string, Source> = {
  black_hole: { yaw: 40, pitch: 25, key: first, power: 1, fill: middle, base: 0.34 },
  aurora_night: { yaw: 0, pitch: 70, key: first, power: 0.6, fill: last, base: 0.24 },
  the_watcher: { yaw: 0, pitch: 60, key: last, power: 0.35, fill: last, base: 0.24, day: true },
  liquid_vortex: { yaw: 0, pitch: 85, key: first, power: 0.55, fill: last, base: 0.3 },
  anime_sky: { yaw: 28, pitch: 52, key: () => [1, 0.98, 0.92], power: 0.62, fill: last, base: 0.55, day: true },
  molten_marble: { yaw: 270, pitch: 55, key: first, power: 0.8, fill: first, base: 0.24 },
  code_rain: { yaw: 0, pitch: 80, key: first, power: 0.6, fill: first, base: 0.24 },
  golden_hour: { yaw: -77, pitch: 14, key: first, power: 1, fill: last, base: 0.42, day: true },
  neon_lotus: { yaw: 0, pitch: 20, key: first, power: 0.8, fill: last, base: 0.32 },
  firefall: { yaw: 20, pitch: 25, key: last, power: 0.9, fill: first, base: 0.4 },
  void_rift: { yaw: 0, pitch: 60, key: last, power: 0.75, fill: first, base: 0.85 },
  cherry_blossom: { yaw: 90, pitch: 50, key: first, power: 0.5, fill: last, base: 0.5, day: true },
  kaleidoscope: { yaw: 0, pitch: 80, key: last, power: 0.6, fill: first, base: 0.42 },
};

export const hasGround = (sky: string) => sky in SOURCES;

export function lightOf(sky: string, colors: Pair, values: Record<string, number>): Light {
  const source = SOURCES[sky];
  let [a, b] = colors.map(colorOf);
  if (values["watcher.invert"]) [a, b] = [b, a];
  const bright = values[`${sky}.brightness`] ?? 1;
  const saturation = values[`${sky}.saturation`] ?? 1;
  const seen = (color: Rgb) => {
    const gray = 0.2126 * color[0] + 0.7152 * color[1] + 0.0722 * color[2];
    return color.map((value) => Math.max(0, gray + (value - gray) * saturation) * bright) as Rgb;
  };
  const horizon = HORIZONS[sky](a, b);
  const key = source.key(a, b);
  const fill = source.fill(a, b);
  const [yaw, pitch] = [source.yaw * RAD, source.pitch * RAD];
  const sun = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
  const faces = WAYS.map((way) => {
    const facing = way[0] * sun[0] + way[1] * sun[1] + way[2] * sun[2];
    const direct = source.power * Math.max(0, facing * 0.8 + 0.2);
    const open = source.base * (way[1] > 0 ? 1.25 : way[1] < 0 ? 0.6 : way[0] ? 0.85 : 1);
    return seen(key.map((value, i) => value * direct + fill[i] * open + horizon[i] * 0.25) as Rgb);
  });
  return {
    fog: seen(horizon),
    water: seen(mixed(horizon, key, source.day ? 0.12 : 0.22)),
    faces,
    glow: shade(WARM, source.day ? 0.35 : 0.95),
    lamp: source.day ? 0.9 : 1.05,
  };
}

export function blend(from: Light, to: Light, part: number): Light {
  return {
    fog: mixed(from.fog, to.fog, part),
    water: mixed(from.water, to.water, part),
    faces: from.faces.map((face, i) => mixed(face, to.faces[i], part)),
    glow: mixed(from.glow, to.glow, part),
    lamp: from.lamp + (to.lamp - from.lamp) * part,
  };
}
