import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { useOn } from "@/gui/store";
import { ELEMENTS, ready } from "./elements";
import { clamp, type Screen } from "./geometry";
import type { Drawing, Piece } from "./types";

type Stage = RefObject<HTMLElement | null>;
type Draw = (piece: Piece) => Drawing;

export const DOCKED = "(max-width: 900px), (pointer: coarse)";

const WIDE = 640;
const SMALLEST = { width: 340, height: 330 };
const LARGEST = 1.45;
const FONTS_WAIT = 2000;

export function useMedia(query: string): boolean {
  const subscribe = useCallback(
    (change: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", change);
      return () => media.removeEventListener("change", change);
    },
    [query]
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}

export function useScreen(stage: Stage, docked: boolean): Screen | null {
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  useLayoutEffect(() => {
    const node = stage.current;
    if (!node) return;
    const measure = () => setSize({ width: node.clientWidth, height: node.clientHeight });
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(node);
    return () => observer.disconnect();
  }, [stage]);
  return useMemo(() => {
    if (!size) return null;
    const fitting = Math.min(size.width / SMALLEST.width, size.height / SMALLEST.height);
    const width = docked ? Math.round(size.width / clamp(fitting, 1, LARGEST)) : WIDE;
    const zoom = size.width / width;
    return { width, height: Math.round(size.height / zoom), zoom };
  }, [size, docked]);
}

export function useSeen(stage: Stage, share: number): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSeen(entry.isIntersecting && entry.intersectionRatio >= share),
      { threshold: share }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [stage, share]);
  return seen;
}

export function useMoving(stage: Stage): boolean {
  const animated = useOn("Animations");
  const frozen = useOn("Freeze");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const seen = useSeen(stage, 0);
  const [awake, setAwake] = useState(() => !document.hidden);
  useEffect(() => {
    const change = () => setAwake(!document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => document.removeEventListener("visibilitychange", change);
  }, []);
  return seen && awake && animated && !frozen && !reduced;
}

export function useFonts(): boolean {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let alive = true;
    const show = () => alive && setLoaded(true);
    const timer = window.setTimeout(show, FONTS_WAIT);
    ready().then(show, show);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, []);
  return loaded;
}

export function useDrawings(modules: readonly string[], moving: boolean): Draw {
  return useCallback(
    ({ type, options, horizontal, vertical }) =>
      ELEMENTS[type]({ options, horizontal, vertical, moving, modules }),
    [modules, moving]
  );
}
