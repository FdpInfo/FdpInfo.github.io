"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { asset } from "@/lib/asset";
import type { Options } from "../types";
import { onTick, useAwake } from "./clock";
import { PIXEL, runs, type Face } from "./fonts";
import { K, paint, type Ink } from "./ink";
import css from "./parts.module.css";

type Place = { x?: number; y?: number };
type Area = Place & { w: number; h: number };
type Drop = { x: number; y: number; ink: string };
type Corners = number | readonly [number, number, number, number];

const CYCLE = 1.122;
const FLOW = { time: 10, loops: 20 };

const CODES: Record<string, string> = Object.fromEntries(
  "000 00a 0a0 0aa a00 a0a fa0 aaa 555 55f 5f5 5ff f55 f5f ff5 fff"
    .split(" ")
    .map((color, index) => [index.toString(16), `#${color}`])
);

export function Layer({
  moving,
  turn,
  beat = 0,
  flow,
  bare,
  children,
}: {
  moving: boolean;
  turn?: boolean;
  beat?: number;
  flow?: boolean;
  bare?: boolean;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const awake = useAwake(moving);

  useEffect(() => {
    if (!awake || !(turn || beat || flow)) return;
    const { style } = root.current!;
    return onTick((seconds) => {
      if (turn) style.setProperty("--turn", `${(-seconds / CYCLE).toFixed(3)}turn`);
      if (beat) style.setProperty("--beat", `${(seconds / beat).toFixed(3)}turn`);
      if (flow) style.setProperty("--flow", ((seconds / FLOW.time) % FLOW.loops).toFixed(4));
    });
  }, [awake, turn, beat, flow]);

  return (
    <div ref={root} className={`${css.layer} ${moving ? "" : css.still} ${bare ? css.bare : ""}`}>
      {children}
    </div>
  );
}

function round(radius: Corners): string {
  return (typeof radius === "number" ? [radius] : radius).map((corner) => `${corner * K}px`).join(" ");
}

export function area({ x = 0, y = 0, w, h }: Area): CSSProperties {
  return { left: x * K, top: y * K, width: w * K, height: h * K };
}

export function shift(x: number, y: number): string {
  return `translate(${x * K}px, ${y * K}px)`;
}

export function Rect({
  ink,
  radius,
  shade,
  className = "",
  style,
  children,
  ...place
}: Area & {
  ink?: Ink;
  radius?: Corners;
  shade?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div
      className={`${css.box} ${shade ? css.shade : ""} ${className}`}
      style={{
        ...area(place),
        ...(typeof ink === "string" ? { background: ink } : ink),
        borderRadius: radius ? round(radius) : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

type FrameProps = Area & { line: number; ink: Ink; radius?: Corners };

export function Frame({ x = 0, y = 0, w, h, line, ...look }: FrameProps) {
  return (
    <Rect
      x={x - line / 2}
      y={y - line / 2}
      w={w + line}
      h={h + line}
      {...look}
      className={css.frame}
      style={{ padding: line * K }}
    />
  );
}

function pieces(face: Face, text: string): ReactNode {
  if (!text.includes("§")) return text;
  let color: string | undefined;
  let bold = false;
  return runs(text).map((run, index) => {
    if (run.code) {
      bold = run.code === "l";
      if (run.code in CODES) color = CODES[run.code];
      if (run.code === "r") color = undefined;
    }
    const weight = bold ? (face === PIXEL ? css.twice : css.bold) : undefined;
    return (
      <span key={index} className={weight} style={{ color }}>
        {run.text}
      </span>
    );
  });
}

export function Words({
  face,
  x = 0,
  y = 0,
  text,
  ink = "#fff",
  shadow,
  scale = 1,
  className = "",
}: Place & {
  face: Face;
  text: string;
  ink?: Ink;
  shadow?: boolean;
  scale?: number;
  className?: string;
}) {
  const size = face.size * scale;
  const style: CSSProperties = {
    left: x * K,
    top: (y + face.base * scale - size * face.lift) * K,
    fontFamily: face.family,
    fontSize: size * K,
    fontWeight: face.weight,
    letterSpacing: face.spacing,
  };
  const base = `${css.words} ${className}`;
  const shaded = `${base} ${shadow ? css[face.shadow] : ""}`;
  if (typeof ink === "string") {
    return (
      <span className={shaded} style={{ ...style, color: ink }}>
        {pieces(face, text)}
      </span>
    );
  }
  const plain = text.replace(/§./g, "");
  return (
    <>
      {shadow ? (
        <span className={`${shaded} ${css.ghost}`} style={style}>
          {plain}
        </span>
      ) : null}
      <span className={`${base} ${css.cut}`} style={{ ...style, ...ink }}>
        {plain}
      </span>
    </>
  );
}

export function Glyph({
  x = 0,
  y = 0,
  size,
  ink,
  drop,
  children,
}: Place & { size: number; ink: string; drop?: Drop; children: ReactNode }) {
  const one = (left: number, top: number, color: string) => (
    <span className={css.glyph} style={{ ...area({ x: left, y: top, w: size, h: size }), color }}>
      {children}
    </span>
  );
  return (
    <>
      {drop ? one(x + drop.x, y + drop.y, drop.ink) : null}
      {one(x, y, ink)}
    </>
  );
}

export function dropOf(options: Options): Drop {
  const { ShadowXDistance, ShadowYDistance, ShadowColor } = options;
  return { x: Number(ShadowXDistance), y: Number(ShadowYDistance), ink: paint(ShadowColor) };
}

const STROKES = {
  comet: "M16 12.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9M10.5 11L3 18.5M13.5 14.5L8 20M9 7.5L4.5 12",
  chart: "M3 20.5h18M3.5 15.5l5.5-6.5 4 4 7.5-9",
  compass: "M12 21.5a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19M15.8 8.2l-2.3 5.3-5.3 2.3 2.3-5.3z",
  signal: "M4 20.5V17M9.5 20.5v-7.5M15 20.5V9M20.5 20.5V4",
  moon: "M20.5 14.5A8.8 8.8 0 1 1 9.5 3.5a7.2 7.2 0 0 0 11 11z",
  info: "M12 21.5a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19M12 11v6M12 7v.1",
  keyboard: "M2.5 6h19v12.5h-19zM6.5 10v.1M10.2 10v.1M13.8 10v.1M17.5 10v.1M8 14.5h8",
  toggle: "M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6zM16 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  target: "M12 19.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15M12 1.5v6M12 16.5v6M1.5 12h6M16.5 12h6",
  flask: "M8.5 3h7M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15.5h10",
  check: "M4 12.5l5.5 5.5L20 6.5",
  cross: "M6 6l12 12M18 6L6 18",
  letter: "M12 10.5V20M12 4.5v.1",
} as const;

export type Stroke = keyof typeof STROKES;

export function Icon({ name, width = 2.4 }: { name: Stroke; width?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={STROKES[name]} />
    </svg>
  );
}

const ITEMS = [
  "helmet",
  "chestplate",
  "leggings",
  "boots",
  "sword",
  "pickaxe",
  "bow",
  "arrow",
  "apple",
  "goldApple",
  "bread",
  "pearl",
  "redPotion",
  "bluePotion",
  "gem",
  "iron",
  "gold",
  "speed",
  "heart",
  "flame",
  "grass",
  "stone",
  "planks",
  "wool",
  "obsidian",
  "sand",
] as const;

export type ItemName = (typeof ITEMS)[number];

const COLUMNS = 9;

type ItemProps = Place & { name: ItemName; size?: number; style?: CSSProperties };

export function Item({ name, x, y, size = 16, style }: ItemProps) {
  const index = ITEMS.indexOf(name);
  const cell = size * K;
  return (
    <i
      className={`${css.box} ${css.sharp}`}
      style={{
        ...area({ x, y, w: size, h: size }),
        backgroundImage: `url(${asset("/media/hud/items.png")})`,
        backgroundSize: `${cell * COLUMNS}px auto`,
        backgroundPosition: `${-(index % COLUMNS) * cell}px ${-Math.floor(index / COLUMNS) * cell}px`,
        ...style,
      }}
    />
  );
}

export function Head({
  x,
  y,
  size,
  radius,
  tint,
  hit,
}: Place & { size: number; radius?: number; tint?: string; hit?: string }) {
  const place = { ...area({ x, y, w: size, h: size }), borderRadius: radius ? radius * K : undefined };
  return (
    <>
      <i
        className={`${css.box} ${css.sharp} ${css.head}`}
        style={{ ...place, backgroundImage: `url(${asset("/media/face.png")})`, filter: tint }}
      />
      {hit ? <i key={hit} className={`${css.box} ${css.hit}`} style={place} /> : null}
    </>
  );
}

const BODY = [
  [4, 0, 8, 8, 8, 8],
  [4, 8, 8, 12, 20, 20],
  [0, 8, 4, 12, 44, 20],
  [12, 8, 4, 12, 36, 52],
  [4, 20, 4, 12, 4, 20],
  [8, 20, 4, 12, 20, 52],
  [4, 0, 8, 8, 40, 8],
] as const;

type BodyProps = Place & { unit: number; tint?: string; hit?: string };

export function Body({ x, y, unit, tint, hit }: BodyProps) {
  const image = `url(${asset("/media/skin.png")})`;
  return (
    <div
      key={hit}
      className={`${css.box} ${hit ? css.flash : ""}`}
      style={{ ...area({ x, y, w: 16 * unit, h: 32 * unit }), filter: tint }}
    >
      {BODY.map(([left, top, w, h, u, v], index) => (
        <i
          key={index}
          className={`${css.box} ${css.sharp}`}
          style={{
            ...area({ x: left * unit, y: top * unit, w: w * unit, h: h * unit }),
            backgroundImage: image,
            backgroundSize: 64 * unit * K,
            backgroundPosition: `${-u * unit * K}px ${-v * unit * K}px`,
          }}
        />
      ))}
    </div>
  );
}
