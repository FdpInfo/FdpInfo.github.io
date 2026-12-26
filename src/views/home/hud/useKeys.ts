import type { KeyboardEvent, RefObject } from "react";
import { letterOf } from "@/lib/keys";
import type { Desk, Tools } from "./useDesk";

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
const FAR = 10;

type Press = KeyboardEvent<HTMLElement>;

function actionOf(event: Press, { state }: Desk, tools: Tools): (() => void) | null {
  const target = event.target as HTMLElement;
  const { key, shiftKey, altKey } = event;
  const writing = target.matches('input[type="text"]');
  if (altKey) return null;
  if (event.ctrlKey || event.metaKey) {
    const letter = letterOf(event);
    if (writing || (letter !== "z" && letter !== "y")) return null;
    return () => tools.travel(letter === "y" || shiftKey ? "redo" : "undo");
  }
  if (key === "Escape") return state.selected || state.creating ? tools.leave : null;
  const id = target.closest<HTMLElement>("[data-piece]")?.dataset.piece ?? state.selected;
  if (!id || writing) return null;
  if (key === "Delete" || key === "Backspace") {
    return target.closest("input, [role=combobox], [role=listbox]") ? null : () => tools.remove(id);
  }
  const step = ARROWS[key];
  if (!step || target.matches("input")) return null;
  const by = shiftKey ? FAR : 1;
  return () => tools.nudge(id, step[0] * by, step[1] * by);
}

export function useKeys(
  desk: RefObject<Desk>,
  tools: Tools,
  editing: boolean,
  { isHolding, cancel }: { isHolding: () => boolean; cancel: () => void }
) {
  return (event: Press) => {
    if (event.defaultPrevented || !editing) return;
    const { key } = event;
    if (isHolding()) {
      if (key === "Alt" || key === "Escape") event.preventDefault();
      if (key === "Escape") cancel();
      return;
    }
    const action = actionOf(event, desk.current, tools);
    if (!action) return;
    event.preventDefault();
    action();
  };
}
