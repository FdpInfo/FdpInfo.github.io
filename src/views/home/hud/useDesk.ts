import { useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, type RefObject } from "react";
import { useGui } from "@/gui/store";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import {
  anchorOf,
  clamp,
  freePlace,
  grow,
  hold,
  moveTo,
  reachable,
  rectOf,
  SCALE,
  type Point,
  type Rect,
  type Screen,
} from "./geometry";
import { useDrawings, useFonts, useMoving, useScreen } from "./hooks";
import { infoOf, newPiece } from "./info";
import { layoutOf, type LayoutName } from "./layouts";
import { save } from "./save";
import { begin, follows, reduce, type State } from "./state";
import type { Drawing, ElementType, Piece, Value } from "./types";

export type Target = { id: string; piece: Piece; drawing: Drawing; anchor: Point };

export type Desk = {
  state: State;
  screen: Screen | null;
  targets: readonly Target[];
  chosen: Target | undefined;
};

export type Tools = {
  open: () => void;
  back: () => void;
  leave: () => void;
  enter: (field?: string) => void;
  pick: (id: string | null, raise?: boolean) => void;
  add: (type: ElementType) => void;
  remove: (id: string) => void;
  wear: (name: LayoutName) => void;
  travel: (way: "undo" | "redo") => void;
  place: (id: string, anchor: Point, scale: number) => void;
  nudge: (id: string, x: number, y: number) => void;
  resize: (scale: number) => void;
  turn: (side: Partial<Pick<Piece, "horizontal" | "vertical">>) => void;
  change: (name: string, value: Value) => void;
};

function panelRect(stage: HTMLElement | null, zoom: number): Rect[] {
  const panel = stage?.querySelector("[data-panel]");
  if (!stage || !panel) return [];
  const [outer, inner] = [stage.getBoundingClientRect(), panel.getBoundingClientRect()];
  return [
    {
      left: (inner.left - outer.left) / zoom,
      top: (inner.top - outer.top) / zoom,
      right: (inner.right - outer.left) / zoom,
      bottom: (inner.bottom - outer.top) / zoom,
    },
  ];
}

export function useDesk(stage: RefObject<HTMLElement | null>, docked: boolean) {
  const { news } = useT("hud");
  const on = useGui((gui) => gui.on);
  const modules = useMemo(() => [...on], [on]);
  const screen = useScreen(stage, docked);
  const moving = useMoving(stage);
  const fonts = useFonts();
  const draw = useDrawings(modules, moving);
  const [state, act] = useReducer(reduce, null, begin);
  const [message, setMessage] = useState("");
  const { now, selected, touched } = state;

  const targets = useMemo<readonly Target[]>(() => {
    if (!screen || !fonts) return [];
    return now.pieces.map((piece) => {
      const drawing = draw(piece);
      const anchor = reachable(anchorOf(piece, screen), drawing.box, piece.scale, screen);
      return { id: piece.id, piece, drawing, anchor };
    });
  }, [now.pieces, screen, fonts, draw]);

  const desk: Desk = { state, screen, targets, chosen: targets.find(({ id }) => id === selected) };
  const latest = useRef(desk);
  useLayoutEffect(() => {
    latest.current = desk;
  });

  useEffect(() => {
    if (touched) save(now);
  }, [now, touched]);

  const tools = useMemo<Tools>(() => {
    const targetOf = (id: string) => latest.current.targets.find((target) => target.id === id);
    const say = (text: string, name = "") => setMessage(fill(text, { name }));
    const focus = () => stage.current?.focus({ preventScroll: true });
    const now = () => performance.now();
    return {
      open: () => act({ type: "create", open: true }),
      back: () => act({ type: "select", id: null }),
      leave: () => {
        const { selected } = latest.current.state;
        const inside = document.activeElement?.closest("[data-panel]");
        const button = stage.current?.querySelector<HTMLElement>(`[data-piece="${selected}"]`);
        if (inside) button?.focus({ preventScroll: true });
        act({ type: "select", id: null });
      },
      enter: (field = "[data-first]") =>
        requestAnimationFrame(() => document.querySelector<HTMLElement>(`#hud [data-panel] ${field}`)?.focus()),
      pick: (id, raise) => act({ type: "select", id, raise }),
      add: (type) => {
        const { screen, targets } = latest.current;
        if (!screen) return;
        const piece = newPiece(type);
        const { box } = draw(piece);
        const others = targets.map(({ anchor, drawing, piece }) => rectOf(anchor, drawing.box, piece.scale));
        const start = anchorOf(piece, screen);
        const anchor = freePlace(start, box, 1, screen, others, panelRect(stage.current, screen.zoom));
        act({ type: "add", piece: anchor === start ? piece : moveTo(piece, anchor, screen) });
        say(news.added, infoOf(type).label);
      },
      remove: (id) => {
        const target = targetOf(id);
        if (!target) return;
        act({ type: "remove", id });
        say(news.removed, infoOf(target.piece.type).label);
        focus();
      },
      wear: (name) => act({ type: "wear", layout: layoutOf(name, latest.current.screen?.width) }),
      travel: (way) => {
        const { past, future } = latest.current.state;
        if (!(way === "undo" ? past : future).length) return;
        act({ type: way });
        say(news[way]);
        requestAnimationFrame(() => document.activeElement === document.body && focus());
      },
      place: (id, anchor, scale) => {
        const { screen } = latest.current;
        const target = targetOf(id);
        if (target && screen) act({ type: "change", piece: moveTo({ ...target.piece, scale }, anchor, screen) });
      },
      nudge: (id, x, y) => {
        const { screen, state } = latest.current;
        const target = targetOf(id);
        if (!target || !screen) return;
        const { piece, anchor, drawing } = target;
        const wanted = { x: anchor.x + x, y: anchor.y + y };
        if (id !== state.selected) act({ type: "select", id });
        act({
          type: "change",
          piece: moveTo(piece, hold(wanted, anchor, drawing.box, piece.scale, screen), screen),
          merge: { tag: `move ${id}`, at: now() },
        });
      },
      resize: (scale) => {
        const { state, screen, chosen } = latest.current;
        if (!chosen || !screen || infoOf(chosen.piece.type).fixed) return;
        const { box } = chosen.drawing;
        const merge = { tag: `scale ${chosen.id}`, at: now() };
        const before = follows(state, merge) ? state.past.at(-1)?.pieces : undefined;
        const piece = before?.find(({ id }) => id === chosen.id) ?? chosen.piece;
        const anchor = reachable(anchorOf(piece, screen), box, piece.scale, screen);
        const next = clamp(Math.round(scale * 100) / 100, SCALE.min, SCALE.max);
        act({
          type: "change",
          piece: moveTo({ ...piece, scale: next }, grow(anchor, box, piece.scale, next, screen), screen),
          merge,
        });
      },
      turn: (side) => {
        const { screen, chosen } = latest.current;
        if (!chosen || !screen) return;
        act({ type: "change", piece: moveTo({ ...chosen.piece, ...side }, chosen.anchor, screen) });
      },
      change: (name, value) => {
        const { chosen } = latest.current;
        if (!chosen) return;
        const { id, piece } = chosen;
        act({
          type: "change",
          piece: { ...piece, options: { ...piece.options, [name]: value } },
          merge: { tag: `${id} ${name}`, at: now() },
        });
      },
    };
  }, [draw, news, stage]);

  return { ...desk, latest, modules, moving, message, tools };
}
