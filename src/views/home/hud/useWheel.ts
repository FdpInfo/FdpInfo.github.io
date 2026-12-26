import { useEffect, type RefObject } from "react";
import { SCALE } from "./geometry";
import type { Desk, Tools } from "./useDesk";

const REST = 250;
const NOTCH = 40;

export function useWheel(
  stage: RefObject<HTMLElement | null>,
  desk: RefObject<Desk>,
  tools: Tools,
  isHolding: () => boolean
) {
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    let scrolled = -REST;
    let used = -REST;
    let turned = 0;
    const scroll = () => {
      scrolled = performance.now();
    };
    const wheel = (event: WheelEvent) => {
      const { chosen } = desk.current;
      const now = performance.now();
      if (!chosen || event.ctrlKey) return;
      if (now - used > REST) {
        const over = (event.target as Element).closest<HTMLElement>("[data-piece]")?.dataset.piece;
        if (over !== chosen.id || now - scrolled < REST) return;
      }
      used = now;
      event.preventDefault();
      if (isHolding()) return;
      turned = turned * event.deltaY > 0 ? turned + event.deltaY : event.deltaY;
      if (Math.abs(turned) < NOTCH) return;
      tools.resize(chosen.piece.scale - Math.sign(turned) * SCALE.step);
      turned = 0;
    };
    node.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      node.removeEventListener("wheel", wheel);
      window.removeEventListener("scroll", scroll);
    };
  }, [stage, desk, tools, isHolding]);
}
