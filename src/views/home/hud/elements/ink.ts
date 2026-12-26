import type { CSSProperties } from "react";
import type { Color, Options, Value } from "../types";

export const K = 8;

export type Ink = string | CSSProperties;

const GUI_SCALE = 3;
const FLAT = 100000;
const RAINBOW = ["#f00", "#ff0", "#0f0", "#0ff", "#00f", "#f0f"];

function share(value: number): string {
  return `${Math.round(value * 1000) / 10}%`;
}

export function clear(color: string, alpha: number): string {
  return alpha >= 1 ? color : `color-mix(in srgb, ${color} ${share(alpha)}, transparent)`;
}

export function dark(color: string, keep: number): string {
  return `color-mix(in srgb, ${color} ${share(keep)}, #000)`;
}

function wave(from: string, to: string, index: number): string {
  const phase = `var(--turn) + ${Math.round(index * 55) / 100}rad`;
  return `color-mix(in srgb, var(${from}) calc(50% + 50% * sin(${phase})), var(${to}))`;
}

export function theme(index = 0, alpha = 1): string {
  return clear(wave("--c1", "--c2", index), alpha);
}

export function themeInk(index = 0): string {
  return wave("--ink-on-dark", "--ink-2-on-dark", index);
}

export function themeBack(index = 0, alpha = 1): string {
  return clear(dark(theme(index), 0.49), alpha);
}

export function isColor(value: Value): value is Color {
  return typeof value === "object" && "hex" in value;
}

export function follows(options: Options): boolean {
  return Object.values(options).some((value) => isColor(value) && value.follow);
}

export function alphaOf({ hex }: Color): number {
  return parseInt(hex.slice(7, 9) || "ff", 16) / 255;
}

export function paint(color: Value, alpha?: number): string {
  if (!isColor(color)) return "#fff";
  if (color.follow) return theme(0, alpha ?? alphaOf(color));
  return alpha === undefined ? color.hex : clear(color.hex.slice(0, 7), alpha);
}

export function paintInk(color: Value): string {
  return isColor(color) && color.follow ? clear(themeInk(), alphaOf(color)) : paint(color);
}

function bright(color: Color): string {
  if (color.follow) return theme();
  const parts = [1, 3, 5].map((at) => parseInt(color.hex.slice(at, at + 2), 16));
  const top = Math.max(...parts);
  return `rgb(${parts.map((part) => (top ? Math.round((part / top) * 255) : 255)).join(" ")})`;
}

export function pulse(color: Value, turns: number): string {
  if (!isColor(color)) return "#fff";
  const phase = `var(--beat) + ${Math.round(turns * 1000) / 1000}turn`;
  return `color-mix(in srgb, ${bright(color)} calc(75% + 25% * cos(${phase})), #000)`;
}

export function hue(turns: number, saturation: number, brightness: number, phase = "0deg"): string {
  const lightness = brightness * (1 - saturation / 2);
  const rest = Math.min(lightness, 1 - lightness);
  const strength = share(rest ? (brightness - lightness) / rest : 0);
  return `hsl(calc(${phase} + ${Math.round(turns * 360)}deg) ${strength} ${share(lightness)})`;
}

export function hashOf(text: string): number {
  let hash = 7;
  for (const letter of text) hash = (hash * 31 + letter.charCodeAt(0)) % 9973;
  return hash / 9973;
}

export type Corner = { x: number; y: number };

export function flow(
  colors: readonly string[],
  strength: Corner,
  { x, y }: Corner = { x: 0, y: 0 },
  speed = 1
): CSSProperties {
  const width = strength.x ? (Math.abs(strength.x) / GUI_SCALE) * K : FLAT;
  const height = strength.y ? (Math.abs(strength.y) / GUI_SCALE) * K : FLAT;
  const toRight = strength.x >= 0;
  const towards = `${strength.y > 0 ? "top" : "bottom"} ${toRight ? "right" : "left"}`;
  const stops = [...colors, ...colors, colors[0]].join(", ");
  const step = (toRight ? -1 : 1) * width * speed;
  return {
    backgroundImage: `linear-gradient(to ${towards}, ${stops})`,
    backgroundSize: `${width}px ${height}px`,
    backgroundPosition: `calc(${-x * K}px + var(--flow) * ${step}px) ${-y * K}px`,
  };
}

export function rainbow(options: Options, corner?: Corner): CSSProperties {
  return flow(RAINBOW, { x: Number(options["Rainbow-X"]), y: Number(options["Rainbow-Y"]) }, corner);
}

export function gradient(options: Options, name: string, corner?: Corner): CSSProperties {
  const count = Number(options[`Max-${name}-Gradient-Colors`]);
  const colors = Array.from({ length: count }, (_, index) => paint(options[`${name}-Gradient${index + 1}`]));
  const strength = { x: Number(options["Gradient-X"]), y: Number(options["Gradient-Y"]) };
  return flow(colors, strength, corner, Number(options[`${name}-Gradient-Speed`]));
}

export function shaded(options: Options, name: string): boolean {
  return ["Rainbow", "Gradient"].includes(String(options[`${name}-Color`]));
}

export function modeInk(options: Options, name: string, custom: string, corner: Corner): Ink {
  if (!shaded(options, name)) return custom;
  return options[`${name}-Color`] === "Rainbow" ? rainbow(options, corner) : gradient(options, name, corner);
}
