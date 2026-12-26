import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { clamp, stepAside, type Point, type Rect, type Screen } from "./geometry";

const FIRST: Point = { x: 380, y: 70 };
const STEP = 10;
const ARROWS: Record<string, Point> = {
  ArrowLeft: { x: -STEP, y: 0 },
  ArrowRight: { x: STEP, y: 0 },
  ArrowUp: { x: 0, y: -STEP },
  ArrowDown: { x: 0, y: STEP },
};

export function useFloating(screen: Screen) {
  const { width, height, zoom } = screen;
  const [place, setPlace] = useState(FIRST);
  const panel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; from: Point } | null>(null);

  const now = (): Point => ({ x: panel.current!.offsetLeft, y: panel.current!.offsetTop });
  const move = (x: number, y: number) => {
    const { offsetWidth, offsetHeight } = panel.current!;
    setPlace({
      x: clamp(x, 0, Math.max(0, width - offsetWidth)),
      y: clamp(y, 0, Math.max(0, height - offsetHeight)),
    });
  };
  const avoid = (rect: Rect) => {
    const { offsetWidth, offsetHeight, offsetParent } = panel.current!;
    const { offsetLeft, offsetTop } = offsetParent as HTMLElement;
    const { x, y } = now();
    const [left, top] = [x + offsetLeft, y + offsetTop];
    const by = stepAside({ left, top, right: left + offsetWidth, bottom: top + offsetHeight }, rect, screen);
    if (by.x || by.y) move(x + by.x, y + by.y);
  };
  const drop = () => {
    drag.current = null;
  };

  return {
    panel,
    avoid,
    style: { "--x": `${place.x}px`, "--y": `${place.y}px` } as CSSProperties,
    nudge: (event: KeyboardEvent) => {
      const step = ARROWS[event.key];
      if (!step) return;
      event.preventDefault();
      const { x, y } = now();
      move(x + step.x, y + step.y);
    },
    grip: {
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (event.button !== 0 || (event.target as Element).closest("[data-tool]")) return;
        drag.current = { x: event.pageX, y: event.pageY, from: now() };
        event.currentTarget.setPointerCapture(event.pointerId);
      },
      onPointerMove: ({ pageX, pageY }: PointerEvent) => {
        const start = drag.current;
        if (start) move(start.from.x + (pageX - start.x) / zoom, start.from.y + (pageY - start.y) / zoom);
      },
      onPointerUp: drop,
      onPointerCancel: drop,
    },
  };
}
