"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { Sky } from "./catalog";
import type { Engine } from "./engine";

const NEAR = "700px 0px";
const PIXELS = { mouse: 1280 * 720, touch: 480_000 };
const ROUNDS = 3;

export type Parts = {
  canvas: RefObject<HTMLCanvasElement | null>;
  view: RefObject<HTMLDivElement | null>;
  tape: RefObject<HTMLSpanElement | null>;
};

export function useEngine({ canvas, view, tape }: Parts, start: Sky["view"]) {
  const [engine, setEngine] = useState<Engine | null>(null);
  const [live, setLive] = useState<string | null>(null);
  const [broken, setBroken] = useState<readonly string[]>([]);
  const [stopped, setStopped] = useState(false);
  const [round, setRound] = useState(1);
  const first = useRef(start);
  first.current = start;

  useEffect(() => {
    const node = canvas.current;
    const box = view.current;
    if (!node || !box) return;
    let alive = true;
    let opened: Engine | null = null;

    const close = () => {
      setEngine(null);
      setLive(null);
    };
    const open = async () => {
      const [{ openSky }, { default: pack }] = await Promise.all([
        import("./engine"),
        import("./shaders.json"),
      ]);
      if (!alive) return;
      opened = openSky(node, pack, {
        view: box,
        start: first.current,
        pixels: window.matchMedia("(hover: none)").matches ? PIXELS.touch : PIXELS.mouse,
        shown: setLive,
        drawn: ({ yaw }) => {
          tape.current?.style.setProperty("translate", `${(-(((yaw % 360) + 360) % 360) * 1.6).toFixed(1)}px`);
        },
        failed: (id) => setBroken((all) => [...all, id]),
        lost: () => {
          close();
          setStopped(true);
        },
      });
      setEngine(opened);
      setStopped(!opened);
    };
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        open().catch(() => alive && setStopped(true));
      },
      { rootMargin: NEAR }
    );
    const again = () => round < ROUNDS && setRound(round + 1);

    near.observe(box);
    node.addEventListener("webglcontextrestored", again);
    return () => {
      alive = false;
      near.disconnect();
      node.removeEventListener("webglcontextrestored", again);
      opened?.stop();
      close();
    };
  }, [canvas, view, tape, round]);

  return { engine, live, broken, stopped };
}
