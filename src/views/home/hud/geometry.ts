import type { Box, Horizontal, Piece, Vertical } from "./types";

export type Point = { x: number; y: number };
export type Rect = { left: number; top: number; right: number; bottom: number };
export type Screen = { width: number; height: number; zoom: number };
export type Guide = { axis: "x" | "y"; at: number; from: number; to: number };

type Span = [low: number, high: number];
type Line = Omit<Guide, "axis">;

export const SCALE = { min: 0.5, max: 3, step: 0.05 };

const SLACK = 1;
const SAME = 0.01;
const MARGIN = 4;
const ASIDE = 8;
const GRID = 6;

function tidy(value: number): number {
  return Math.round(value * 1000) / 1000 + 0;
}

export function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

function across(side: Horizontal | Vertical, value: number, size: number): number {
  if (side === "Left" || side === "Up") return value;
  return (side === "Middle" ? Math.floor(size / 2) : size) - value;
}

export function anchorOf({ x, y, scale, horizontal, vertical }: Piece, screen: Screen): Point {
  return {
    x: scale * across(horizontal, x, screen.width),
    y: scale * across(vertical, y, screen.height),
  };
}

export function moveTo(piece: Piece, anchor: Point, screen: Screen): Piece {
  return {
    ...piece,
    x: tidy(across(piece.horizontal, anchor.x / piece.scale, screen.width)),
    y: tidy(across(piece.vertical, anchor.y / piece.scale, screen.height)),
  };
}

export function rectOf({ x, y }: Point, [left, top, right, bottom]: Box, scale: number): Rect {
  return {
    left: x + left * scale,
    top: y + top * scale,
    right: x + right * scale,
    bottom: y + bottom * scale,
  };
}

function limits(low: number, high: number, scale: number, size: number): Span {
  const first = -scale * (low + SLACK);
  const last = size - scale * (high - SLACK);
  return first < last ? [first, last] : [last, first];
}

function each(
  anchor: Point,
  box: Box,
  screen: Screen,
  place: (at: number, low: number, high: number, size: number, axis: "x" | "y") => number
): Point {
  return {
    x: place(anchor.x, box[0], box[2], screen.width, "x"),
    y: place(anchor.y, box[1], box[3], screen.height, "y"),
  };
}

export function hold(anchor: Point, start: Point, box: Box, scale: number, screen: Screen): Point {
  return each(anchor, box, screen, (at, low, high, size, axis) => {
    const [first, last] = limits(low, high, scale, size);
    return clamp(at, Math.min(first, start[axis]), Math.max(last, start[axis]));
  });
}

export function grow(anchor: Point, box: Box, from: number, to: number, screen: Screen): Point {
  return each(anchor, box, screen, (at, low, high, size) => {
    const inside = at === clamp(at, ...limits(low, high, from, size));
    return inside ? clamp(at, ...limits(low, high, to, size)) : at;
  });
}

export function cornerOf([left, top, right, bottom]: Box): Point {
  return {
    x: Math.abs(left) > Math.abs(right) ? left : right,
    y: Math.abs(top) > Math.abs(bottom) ? top : bottom,
  };
}

export function stretch(corner: Point, scale: number, by: Point): number {
  const wanted = scale + (by.x * corner.x + by.y * corner.y) / (corner.x ** 2 + corner.y ** 2);
  return clamp(Math.round(wanted * 100) / 100, SCALE.min, SCALE.max);
}

export function reachable(anchor: Point, box: Box, scale: number, screen: Screen): Point {
  return each(anchor, box, screen, (at, low, high, size) => {
    const [from, to] = [at + low * scale, at + high * scale];
    const seen = Math.min(to, size) - Math.max(from, 0);
    return seen >= Math.min(to - from, size) / 2 ? at : clamp(at, ...limits(low, high, scale, size));
  });
}

function lines(rect: Rect, axis: "x" | "y"): Line[] {
  const [low, high, from, to] =
    axis === "x"
      ? [rect.left, rect.right, rect.top, rect.bottom]
      : [rect.top, rect.bottom, rect.left, rect.right];
  return [low, (low + high) / 2, high].map((at) => ({ at, from, to }));
}

export function snap(
  rect: Rect,
  others: readonly Rect[],
  { width, height }: Screen,
  reach: number
): { by: Point; guides: Guide[] } {
  const by = { x: 0, y: 0 };
  const guides: Guide[] = [];
  const targets = [{ left: 0, top: 0, right: width, bottom: height }, ...others];
  for (const axis of ["x", "y"] as const) {
    const own = lines(rect, axis);
    const found = targets.flatMap((target) => lines(target, axis));
    let best = reach;
    for (const { at } of found) {
      for (const mine of own) {
        const away = at - mine.at;
        if (Math.abs(away) < Math.abs(best)) best = away;
      }
    }
    if (best === reach) continue;
    by[axis] = best;
    for (const line of found) {
      if (!own.some((mine) => Math.abs(mine.at + best - line.at) < SAME)) continue;
      const known = guides.find((guide) => guide.axis === axis && Math.abs(guide.at - line.at) < SAME);
      const from = Math.min(line.from, own[0].from, known?.from ?? Infinity);
      const to = Math.max(line.to, own[0].to, known?.to ?? -Infinity);
      if (known) Object.assign(known, { from, to });
      else guides.push({ axis, at: line.at, from, to });
    }
  }
  return { by, guides };
}

function overlap(a: Rect, b: Rect): number {
  const width = Math.min(a.right, b.right) - Math.max(a.left, b.left);
  const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
  return width > 0 && height > 0 ? width * height : 0;
}

function around({ left, top, right, bottom }: Rect, room: number): Rect {
  return { left: left - room, top: top - room, right: right + room, bottom: bottom + room };
}

export function stepAside(own: Rect, other: Rect, { width, height }: Screen): Point {
  const taken = around(other, ASIDE);
  if (!overlap(own, taken)) return { x: 0, y: 0 };
  const ways: Point[] = [
    { x: 0, y: taken.top - own.bottom },
    { x: 0, y: taken.bottom - own.top },
    { x: taken.left - own.right, y: 0 },
    { x: taken.right - own.left, y: 0 },
  ];
  const [best = { x: 0, y: 0 }] = ways
    .filter(({ x, y }) => own.left + x >= 0 && own.right + x <= width && own.top + y >= 0 && own.bottom + y <= height)
    .sort((a, b) => Math.abs(a.x + a.y) - Math.abs(b.x + b.y));
  return best;
}

export function freePlace(
  anchor: Point,
  box: Box,
  scale: number,
  screen: Screen,
  others: readonly Rect[],
  panel: readonly Rect[]
): Point {
  const covered = (at: Point, room: number, taken: readonly Rect[]) => {
    const own = around(rectOf(at, box, scale), room);
    return taken.reduce((sum, other) => sum + overlap(own, other), 0);
  };
  const first = reachable(anchor, box, scale, screen);
  if (first.x === anchor.x && first.y === anchor.y && !covered(anchor, 0, others)) return anchor;

  const taken = [...others, ...panel];
  const { left, top, right, bottom } = rectOf({ x: 0, y: 0 }, box, scale);
  let best = first;
  let least = Infinity;
  for (let y = MARGIN - top; y + bottom <= screen.height - MARGIN; y += GRID) {
    for (let x = MARGIN - left; x + right <= screen.width - MARGIN; x += GRID) {
      const cost = covered({ x, y }, MARGIN, taken) * 1000 + Math.hypot(x - first.x, y - first.y);
      if (cost >= least) continue;
      least = cost;
      best = { x, y };
    }
  }
  return best;
}
