import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from "react";
import {
  cornerOf,
  grow,
  hold,
  rectOf,
  snap,
  stretch,
  type Guide,
  type Point,
  type Rect,
  type Screen,
} from "./geometry";
import type { Desk, Target, Tools } from "./useDesk";

export type Held = { id: string; anchor: Point; scale: number; guides: readonly Guide[] };

type Grab = {
  target: Target;
  sizing: boolean;
  touch: boolean;
  pointer: number;
  from: Point;
  since: number;
  sure: boolean;
  live: Held | null;
  others: readonly Rect[];
};

const START = { mouse: 3, touch: 6 };
const REST = 110;
const REACH = 6;

function pointOn(stage: HTMLElement, { clientX, clientY }: { clientX: number; clientY: number }): Point {
  const { left, top } = stage.getBoundingClientRect();
  return { x: clientX - left, y: clientY - top };
}

function decide(grab: RefObject<Grab | null>, { x, y }: Point) {
  const current = grab.current;
  if (!current || current.sure) return;
  const [across, down] = [Math.abs(x - current.from.x), Math.abs(y - current.from.y)];
  if (Math.hypot(across, down) < START.touch) return;
  if (across > down * 0.6 || performance.now() - current.since > REST) current.sure = true;
  else grab.current = null;
}

function sized({ id, piece, drawing, anchor }: Target, by: Point, screen: Screen): Held {
  const scale = stretch(cornerOf(drawing.box), piece.scale, by);
  return { id, scale, anchor: grow(anchor, drawing.box, piece.scale, scale, screen), guides: [] };
}

function moved({ target, others }: Grab, by: Point, screen: Screen, free: boolean): Held {
  const { id, piece, drawing, anchor } = target;
  const { scale } = piece;
  const wanted = { x: anchor.x + Math.round(by.x), y: anchor.y + Math.round(by.y) };
  const place = hold(wanted, anchor, drawing.box, scale, screen);
  if (free) return { id, scale, anchor: place, guides: [] };
  const { by: pull, guides } = snap(rectOf(place, drawing.box, scale), others, screen, REACH / screen.zoom);
  return { id, scale, anchor: { x: place.x + pull.x, y: place.y + pull.y }, guides };
}

export function useGrab(stage: RefObject<HTMLElement | null>, desk: RefObject<Desk>, tools: Tools) {
  const grab = useRef<Grab | null>(null);
  const dragged = useRef(false);
  const [held, setHeld] = useState<Held | null>(null);
  const isHolding = useCallback(() => grab.current !== null, []);
  const cancel = useCallback(() => {
    grab.current = null;
    setHeld(null);
  }, []);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const move = (event: TouchEvent) => {
      decide(grab, pointOn(node, event.touches[0]));
      if (grab.current?.sure && event.cancelable) event.preventDefault();
    };
    node.addEventListener("touchmove", move, { passive: false });
    return () => node.removeEventListener("touchmove", move);
  }, [stage]);

  const release = (event: PointerEvent) => {
    if (event.pointerId === grab.current?.pointer) cancel();
  };

  return {
    held,
    isHolding,
    cancel,
    handlers: {
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        dragged.current = false;
        const { screen, chosen, targets } = desk.current;
        const hit = event.target as Element;
        const button = hit.closest<HTMLElement>("[data-piece]");
        const sizing = hit.matches("[data-size]");
        const target = sizing ? chosen : targets.find(({ id }) => id === button?.dataset.piece);
        if (!target || !screen || event.button !== 0 || !event.isPrimary) return;
        const touch = event.pointerType === "touch";
        grab.current = {
          target,
          sizing,
          touch,
          pointer: event.pointerId,
          from: pointOn(event.currentTarget, event),
          since: performance.now(),
          sure: sizing || !touch || target === chosen,
          live: null,
          others: targets
            .filter((other) => other !== target)
            .map(({ anchor, drawing, piece }) => rectOf(anchor, drawing.box, piece.scale)),
        };
        if (touch) return;
        hit.setPointerCapture(event.pointerId);
        if (sizing) return;
        button?.focus({ preventScroll: true });
        tools.pick(target.id, true);
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        const { screen } = desk.current;
        if (event.pointerId !== grab.current?.pointer || !screen) return;
        const now = pointOn(event.currentTarget, event);
        decide(grab, now);
        const current = grab.current;
        if (!current?.sure) return;
        const [x, y] = [now.x - current.from.x, now.y - current.from.y];
        if (!current.live) {
          if (Math.hypot(x, y) < (current.touch ? START.touch : START.mouse)) return;
          dragged.current = true;
          tools.pick(current.target.id, true);
        }
        const by = { x: x / screen.zoom, y: y / screen.zoom };
        current.live = current.sizing
          ? sized(current.target, by, screen)
          : moved(current, by, screen, event.altKey);
        setHeld(current.live);
      },
      onPointerUp: (event: PointerEvent<HTMLElement>) => {
        const live = event.pointerId === grab.current?.pointer && grab.current.live;
        if (live) tools.place(live.id, live.anchor, live.scale);
        release(event);
      },
      onPointerCancel: release,
      onLostPointerCapture: release,
      onClick: (event: MouseEvent<HTMLElement>) => {
        const hit = event.target as Element;
        const byKey = event.detail === 0;
        if ((dragged.current && !byKey) || hit.closest("[data-panel], [data-size]")) return;
        const id = hit.closest<HTMLElement>("[data-piece]")?.dataset.piece ?? null;
        tools.pick(id, true);
        if (id && byKey) tools.enter();
      },
      onDoubleClick: (event: MouseEvent<HTMLElement>) => {
        if ((event.target as Element).closest("[data-piece]")) tools.enter('input[type="text"]');
      },
    },
  };
}
