"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { onSight } from "@/lib/sight";
import type { Sky } from "./catalog";
import type { Engine } from "./engine";

const NEAR = "700px 0px";
const PIXELS = { mouse: 1280 * 720, touch: 480_000 };
const ROUNDS = 3;
const TRIES = 10;
const RETRY = 6000;

export type Parts = {
  canvas: RefObject<HTMLCanvasElement | null>;
  view: RefObject<HTMLDivElement | null>;
  tape: RefObject<HTMLSpanElement | null>;
};

export function useEngine(
  { canvas, view, tape }: Parts,
  start: Sky["view"],
  onRest: (yaw: number) => void
) {
  const [engine, setEngine] = useState<Engine | null>(null);
  const [live, setLive] = useState<string | null>(null);
  const [broken, setBroken] = useState<readonly string[]>([]);
  const [stopped, setStopped] = useState(false);
  const [round, setRound] = useState(1);
  const first = useRef(start);
  const rested = useRef(onRest);
  first.current = start;
  rested.current = onRest;

  useEffect(() => {
    const node = canvas.current;
    const box = view.current;
    if (!node || !box) return;
    let alive = true;
    let opened: Engine | null = null;
    let timer = 0;

    const close = () => {
      setEngine(null);
      setLive(null);
    };
    const load = () => Promise.all([import("./engine"), import("./shaders.json")]);
    const open = ([{ openSky }, { default: pack }]: Awaited<ReturnType<typeof load>>) => {
      if (!alive) return;
      opened = openSky(node, pack, {
        view: box,
        start: first.current,
        pixels: window.matchMedia("(hover: none)").matches ? PIXELS.touch : PIXELS.mouse,
        shown: setLive,
        drawn: ({ yaw }) => {
          tape.current?.style.setProperty("translate", `${(-(((yaw % 360) + 360) % 360) * 1.6).toFixed(1)}px`);
        },
        rested: (yaw) => rested.current(yaw),
        failed: (id) => setBroken((all) => [...all, id]),
        lost: () => {
          close();
          setStopped(true);
        },
      });
      setEngine(opened);
      setStopped(!opened);
    };
    const start = (tries: number) => {
      const retry = () => {
        if (alive && tries) timer = window.setTimeout(start, RETRY, tries - 1);
      };
      load()
        .then(open, retry)
        .catch(() => alive && setStopped(true));
    };
    const again = () => round < ROUNDS && setRound(round + 1);

    const forget = onSight(
      box,
      ({ isIntersecting }) => {
        if (!isIntersecting) return;
        forget();
        start(TRIES);
      },
      { rootMargin: NEAR }
    );
    node.addEventListener("webglcontextrestored", again);
    return () => {
      alive = false;
      window.clearTimeout(timer);
      forget();
      node.removeEventListener("webglcontextrestored", again);
      opened?.stop();
      close();
    };
  }, [canvas, view, tape, round]);

  return { engine, live, broken, stopped };
}
