import { layoutOf, type Layout } from "./layouts";
import { load } from "./save";
import type { Piece } from "./types";

type Merge = { tag: string; at: number };

export type State = {
  now: Layout;
  past: readonly Layout[];
  future: readonly Layout[];
  merge: Merge | null;
  selected: string | null;
  creating: boolean;
  touched: boolean;
};

type Action =
  | { type: "select"; id: string | null; raise?: boolean }
  | { type: "create"; open: boolean }
  | { type: "add"; piece: Piece }
  | { type: "change"; piece: Piece; merge?: Merge }
  | { type: "remove"; id: string }
  | { type: "wear"; layout: Layout }
  | { type: "undo" | "redo" };

const STEPS = 100;
const PAUSE = 900;

export function begin(): State {
  const saved = load();
  return {
    now: saved ?? layoutOf("standard"),
    past: [],
    future: [],
    merge: null,
    selected: null,
    creating: false,
    touched: saved !== null,
  };
}

export function follows(state: State, merge?: Merge): boolean {
  return Boolean(merge && state.merge?.tag === merge.tag && merge.at - state.merge.at < PAUSE);
}

function commit(state: State, now: Layout, merge?: Merge): State {
  return {
    ...state,
    now,
    past: follows(state, merge) ? state.past : [...state.past, state.now].slice(-STEPS),
    future: [],
    merge: merge ?? null,
    touched: true,
  };
}

function travel(state: State, now: Layout, past: State["past"], future: State["future"]): State {
  const known = now.pieces.some(({ id }) => id === state.selected);
  return { ...state, now, past, future, merge: null, selected: known ? state.selected : null };
}

function raised(pieces: readonly Piece[], id: string): readonly Piece[] {
  if (pieces.at(-1)?.id === id) return pieces;
  return [...pieces.filter((piece) => piece.id !== id), ...pieces.filter((piece) => piece.id === id)];
}

export function reduce(state: State, action: Action): State {
  const { now, past, future } = state;
  switch (action.type) {
    case "select": {
      const { id, raise } = action;
      const pieces = id && raise ? raised(now.pieces, id) : now.pieces;
      if (state.touched && !state.creating && id === state.selected && pieces === now.pieces) return state;
      return {
        ...state,
        now: pieces === now.pieces ? now : { ...now, pieces },
        selected: id,
        creating: false,
        touched: true,
      };
    }
    case "create":
      return { ...state, creating: action.open, selected: null, touched: true };
    case "add": {
      const added = commit(state, { name: null, pieces: [...now.pieces, action.piece] });
      return { ...added, selected: action.piece.id, creating: false };
    }
    case "change": {
      const { piece, merge } = action;
      const pieces = now.pieces.map((old) => (old.id === piece.id ? piece : old));
      return commit(state, { name: null, pieces }, merge);
    }
    case "remove": {
      const pieces = now.pieces.filter(({ id }) => id !== action.id);
      const left = commit(state, { name: null, pieces });
      return { ...left, selected: state.selected === action.id ? null : state.selected };
    }
    case "wear":
      return { ...commit(state, action.layout), selected: null, creating: false };
    case "undo":
      return past.length ? travel(state, past.at(-1)!, past.slice(0, -1), [now, ...future]) : state;
    case "redo":
      return future.length ? travel(state, future[0], [...past, now], future.slice(1)) : state;
  }
}
