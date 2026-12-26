"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import { DEFAULT_SKIN, Player } from "@/views/home/Player";
import type { Draw, Options } from "../types";
import { K } from "./ink";
import css from "./Model.module.css";
import { Layer, Rect } from "./parts";

const UNIT = 90 / 32;
const EYES = 80;
const [WIDTH, HEIGHT] = [60, 110];

function turnOf(degrees: number): string {
  return `${(Math.atan(degrees / 40) * 20).toFixed(1)}deg`;
}

export function Figure({ unit, sweep }: { unit: number; sweep?: boolean }) {
  return (
    <div className={css.lean} style={{ "--u": `${unit * K}px` } as CSSProperties}>
      <div className={`${css.turn} ${sweep ? css.sweep : ""}`}>
        <Player cape="lavender" skin={DEFAULT_SKIN} />
      </div>
    </div>
  );
}

function useGaze(root: RefObject<HTMLDivElement | null>, yaw: boolean, pitch: boolean) {
  useEffect(() => {
    const node = root.current;
    if (!node || (!yaw && !pitch)) return;
    let frame = 0;
    const look = ({ clientX, clientY }: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { left, top, height } = node.getBoundingClientRect();
        const [x, y] = [clientX - left, clientY - top].map((distance) => (distance * HEIGHT) / height);
        if (yaw) node.style.setProperty("--look-yaw", turnOf(x - WIDTH / 2));
        if (pitch) node.style.setProperty("--look-pitch", turnOf(HEIGHT - 10 - EYES - y));
      });
    };
    window.addEventListener("mousemove", look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", look);
      node.style.removeProperty("--look-yaw");
      node.style.removeProperty("--look-pitch");
    };
  }, [root, yaw, pitch]);
}

function Own({ options, moving }: { options: Options; moving: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const { Yaw, Pitch, CustomYaw, CustomPitch } = options;
  useGaze(root, moving && Yaw === "Player", moving && Pitch === "Player");
  const custom = {
    ...(Yaw === "Custom" ? { "--yaw": turnOf(Number(CustomYaw)) } : {}),
    ...(Pitch === "Custom" ? { "--pitch": turnOf(-Number(CustomPitch)) } : {}),
  } as CSSProperties;
  return (
    <div ref={root} className={css.own} style={{ width: WIDTH * K, height: HEIGHT * K, ...custom }}>
      <Figure unit={UNIT} sweep={Yaw === "Animation"} />
    </div>
  );
}

export const model: Draw = ({ options, moving }) => ({
  box: [-WIDTH / 2, 10 - HEIGHT, WIDTH / 2, 10],
  node: (
    <Layer moving={moving}>
      <Rect x={-WIDTH / 2} y={10 - HEIGHT} w={WIDTH} h={HEIGHT}>
        <Own options={options} moving={moving} />
      </Rect>
    </Layer>
  ),
});
