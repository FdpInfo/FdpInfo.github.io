"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const TICK = 60;
const waves = new Set<(seconds: number) => void>();
let ticking = 0;

function watchTab(listener: () => void) {
  document.addEventListener("visibilitychange", listener);
  return () => document.removeEventListener("visibilitychange", listener);
}

export function useAwake(moving: boolean): boolean {
  const seen = useSyncExternalStore(
    watchTab,
    () => !document.hidden,
    () => true
  );
  return moving && seen;
}

export function useEvery(awake: boolean, ms: number, act: () => void) {
  const latest = useRef(act);
  useEffect(() => {
    latest.current = act;
  });
  useEffect(() => {
    if (!awake) return;
    const timer = window.setInterval(() => latest.current(), ms);
    return () => window.clearInterval(timer);
  }, [awake, ms]);
}

export function onTick(wave: (seconds: number) => void): () => void {
  waves.add(wave);
  ticking ||= window.setInterval(() => {
    const seconds = performance.now() / 1000;
    waves.forEach((other) => other(seconds));
  }, TICK);
  return () => {
    waves.delete(wave);
    if (waves.size) return;
    window.clearInterval(ticking);
    ticking = 0;
  };
}

export function useCount(moving: boolean, ms: number): number {
  const [count, setCount] = useState(0);
  useEvery(useAwake(moving), ms, () => setCount((current) => current + 1));
  return count;
}
