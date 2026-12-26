import { clamp, SCALE } from "./geometry";
import { fontOf, HORIZONTAL, infoOf, isType, LONGEST, newPiece, VERTICAL } from "./info";
import { LAYOUTS, type Layout, type LayoutName } from "./layouts";
import type { ElementType, Font, Horizontal, Option, Piece, Value, Vertical } from "./types";

const KEY = "fdp-hud";
const VERSION = 1;
const FAR = 10000;
const MOST = 100;

type Saved = Partial<Record<string, unknown>>;

function isObject(value: unknown): value is Saved {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && Math.abs(value) <= FAR;
}

function checked({ kind, min = -FAR, max = FAR, choices = [], value: usual }: Option, value: unknown): Value {
  switch (kind) {
    case "switch":
      return typeof value === "boolean" ? value : usual;
    case "whole":
      return isNumber(value) ? clamp(Math.round(value), min, max) : usual;
    case "decimal":
      return isNumber(value) ? clamp(value, min, max) : usual;
    case "choice":
      return choices.includes(value as string) ? (value as string) : usual;
    case "text":
      return typeof value === "string" ? value.slice(0, LONGEST) : usual;
    case "color":
      return isObject(value) && /^#[\da-f]{8}$/i.test(String(value.hex)) && typeof value.follow === "boolean"
        ? { hex: String(value.hex), follow: value.follow }
        : usual;
    case "font":
      return (isObject(value) && fontOf(value as Font)?.value) || usual;
  }
}

function pieceFrom(saved: unknown): Piece | null {
  if (!isObject(saved) || !isType(saved.type)) return null;
  const { type, x, y, scale, horizontal, vertical, options } = saved as Saved & { type: ElementType };
  if (!isNumber(x) || !isNumber(y) || !isNumber(scale)) return null;
  if (!HORIZONTAL.includes(horizontal as Horizontal) || !VERTICAL.includes(vertical as Vertical)) return null;
  const info = infoOf(type);
  const given = isObject(options) ? options : {};
  return newPiece(type, {
    x,
    y,
    scale: info.fixed ? 1 : clamp(scale, SCALE.min, SCALE.max),
    horizontal: horizontal as Horizontal,
    vertical: vertical as Vertical,
    options: Object.fromEntries(info.options.map((option) => [option.name, checked(option, given[option.name])])),
  });
}

export function load(): Layout | null {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "null");
    if (!isObject(saved) || saved.version !== VERSION || !Array.isArray(saved.pieces)) return null;
    const pieces = saved.pieces
      .slice(0, MOST)
      .map(pieceFrom)
      .filter((piece) => piece !== null)
      .filter(({ type }, index, all) => !infoOf(type).single || all.findIndex((one) => one.type === type) === index);
    if (pieces.length < saved.pieces.length && !pieces.length) return null;
    const name = LAYOUTS.includes(saved.name as LayoutName) ? (saved.name as LayoutName) : null;
    return { name, pieces };
  } catch {
    return null;
  }
}

export function save({ name, pieces }: Layout) {
  try {
    const slim = pieces.map(({ id, options, ...rest }) => ({
      ...rest,
      options: Object.fromEntries(
        infoOf(rest.type)
          .options.filter((option) => JSON.stringify(option.value) !== JSON.stringify(options[option.name]))
          .map((option) => [option.name, options[option.name]])
      ),
    }));
    window.localStorage.setItem(KEY, JSON.stringify({ version: VERSION, name, pieces: slim }));
  } catch {}
}
