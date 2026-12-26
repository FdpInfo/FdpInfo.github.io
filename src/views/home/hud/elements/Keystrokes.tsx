"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import type { Draw, Font, Options } from "../types";
import { PIXEL, faceOf, wide, type Face } from "./fonts";
import { K, follows, paint, paintInk } from "./ink";
import css from "./Keystrokes.module.css";
import { Layer, Words, area } from "./parts";

type Key = "W" | "A" | "S" | "D" | "Space" | "L" | "R";
type Place = { key: Key; x: number; y: number; w: number };

const GAP = 3;
const SCREEN_PX = 1 / 3;
const CODES: Record<string, Key> = { KeyW: "W", KeyA: "A", KeyS: "S", KeyD: "D", Space: "Space" };
const EXPO = 6.93;
const SECOND = 1000;
const TAP = 120;

function placesOf(size: number, mouse: boolean): Place[] {
  const step = size + GAP;
  const full = size * 3 + GAP * 2;
  const half = (full - GAP) / 2;
  return [
    { key: "W", x: step, y: step, w: size },
    { key: "A", x: 0, y: step * 2, w: size },
    { key: "S", x: step, y: step * 2, w: size },
    { key: "D", x: step * 2, y: step * 2, w: size },
    { key: "Space", x: 0, y: step * 3, w: full },
    ...(mouse
      ? [
          { key: "L" as const, x: 0, y: step * 4, w: half },
          { key: "R" as const, x: half + GAP, y: step * 4, w: half },
        ]
      : []),
  ];
}

function isTyping(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && Boolean(target.closest("input, textarea, select, [contenteditable]"));
}

function usePresses(root: RefObject<HTMLDivElement | null>) {
  const [down, setDown] = useState<ReadonlySet<Key>>(new Set());
  const [clicks, setClicks] = useState({ L: 0, R: 0 });

  useEffect(() => {
    const timers = new Set<number>();
    const touches = new Map<number, Key>();
    const set = (key: Key, on: boolean) =>
      setDown((current) => {
        if (current.has(key) === on) return current;
        const next = new Set(current);
        if (on) next.add(key);
        else next.delete(key);
        return next;
      });
    const later = (ms: number, act: () => void) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        act();
      }, ms);
      timers.add(timer);
    };
    const press = (key: Key) => {
      set(key, true);
      if (key !== "L" && key !== "R") return;
      const count = (step: number) => setClicks((current) => ({ ...current, [key]: current[key] + step }));
      count(1);
      later(SECOND, () => count(-1));
    };
    const release = () => {
      touches.clear();
      setDown((current) => (current.size ? new Set() : current));
    };
    const onKey = (event: KeyboardEvent) => {
      const key = CODES[event.code];
      if (!key || event.repeat || (event.type === "keydown" && isTyping(event.target))) return;
      set(key, event.type === "keydown");
    };
    const onDown = ({ pointerType, pointerId, button, clientX, clientY }: PointerEvent) => {
      if (pointerType === "mouse") {
        if (button === 0) press("L");
        if (button === 2) press("R");
        return;
      }
      const touched = [...(root.current?.querySelectorAll<HTMLElement>("[data-key]") ?? [])].find((element) => {
        const { left, right, top, bottom } = element.getBoundingClientRect();
        return clientX >= left && clientX <= right && clientY >= top && clientY <= bottom;
      });
      if (!touched) return;
      const key = touched.dataset.key as Key;
      touches.set(pointerId, key);
      press(key);
    };
    const onUp = ({ pointerType, pointerId, button }: PointerEvent) => {
      if (pointerType === "mouse") return set(button === 2 ? "R" : "L", false);
      const key = touches.get(pointerId);
      if (key) later(TAP, () => set(key, false));
      touches.delete(pointerId);
    };

    const listening = new AbortController();
    const early = { capture: true, passive: true, signal: listening.signal };
    window.addEventListener("keydown", onKey, early);
    window.addEventListener("keyup", onKey, early);
    window.addEventListener("pointerdown", onDown, early);
    window.addEventListener("pointerup", onUp, early);
    window.addEventListener("pointercancel", onUp, early);
    window.addEventListener("contextmenu", release, early);
    window.addEventListener("blur", release, { signal: listening.signal });
    return () => {
      listening.abort();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [root]);

  return { down, clicks };
}

function Keys({ options, face, size }: { options: Options; face: Face; size: number }) {
  const root = useRef<HTMLDivElement>(null);
  const { down, clicks } = usePresses(root);
  const mode = String(options.OnPressAnimationMode);
  const fills = mode === "Fill" || mode === "ReverseFill";
  const shrink = mode === "Shrink" ? (size * (1 - Number(options.ShrinkPercentage) / 100)) / 2 : 0;
  const pace = fills ? 50 : Number(options.ShrinkSpeed) * 50;
  const line = Number(options.BorderWidth) * SCREEN_PX * K;
  const radius = Math.min(Number(options["RectangleRound-Radius"]), size / 2) * K;
  const look = {
    "--rest": paint(options.Rectangle),
    "--press": paint(options.Press),
    "--time": `${Math.round(pace * EXPO)}ms`,
    "--shrink": `${shrink * K}px`,
    "--half": `${(size / 2) * K}px`,
    "--round": `${radius}px`,
    "--line": options.RenderBorder ? `${line}px solid ${paint(options.Border)}` : "none",
    "--inside": `${-line / 2}px`,
  } as CSSProperties;

  return (
    <div ref={root} style={look}>
      {placesOf(size, Boolean(options.ShowMouseButtons)).map(({ key, x, y, w }) => {
        const pressed = down.has(key);
        const text = (key === "L" || key === "R") && options.ShowCPS ? String(clicks[key]) : key;
        return (
          <div
            key={key}
            data-key={key}
            data-down={pressed ? "" : undefined}
            className={css.key}
            style={area({ x, y, w, h: size })}
          >
            <i className={fills ? css.face : `${css.face} ${css.mixes}`} />
            {fills ? <i className={mode === "Fill" ? css.fill : css.close} /> : null}
            <Words
              face={face}
              x={w / 2 - Math.floor(wide(face, text) / 2)}
              y={size / 2 - Math.floor(face.height / 2) + (face === PIXEL ? 0 : 2)}
              text={text}
              ink={paintInk(options.Text)}
              shadow={Boolean(options["Text-Shadow"])}
            />
          </div>
        );
      })}
    </div>
  );
}

export const keystrokes: Draw = ({ options, moving }) => {
  const face = faceOf(options.Font as Font);
  const size = Math.max(face.height, wide(face, "Space"));
  const rows = options.ShowMouseButtons ? 5 : 4;
  return {
    box: [0, size + GAP, size * 3 + GAP * 2, size * rows + GAP * (rows - 1)],
    node: (
      <Layer moving={moving} turn={follows(options)}>
        <Keys options={options} face={face} size={size} />
      </Layer>
    ),
  };
};
