"use client";

import { useSyncExternalStore } from "react";
import { BASE_PATH, asset } from "@/lib/asset";
import { themeByName } from "@/lib/client-data";
import { localePath, pathLocale } from "@/lib/i18n/config";
import { DEFAULT_THEME, THEME_KEY, themeVars } from "@/lib/theme";
import {
  DEFAULT_ON,
  MODS_KEY,
  QUIET_ON,
  REMEMBERED,
  type ACTION_NAMES,
} from "./live";

export type Note = {
  id: number;
  kind: "on" | "off" | "theme" | "kill" | "panic" | "cape" | "teleport" | "spam";
  name: string;
};

export type Dialog = "gui" | "search" | "menu" | "snake" | null;

type State = {
  on: ReadonlySet<string>;
  theme: string;
  dialog: Dialog;
  notes: readonly Note[];
  ready: boolean;
};

const SERVER: State = {
  on: new Set(DEFAULT_ON),
  theme: DEFAULT_THEME,
  dialog: null,
  notes: [],
  ready: false,
};

const NOTE_LIFE = 2600;
const listeners = new Set<() => void>();
let state = SERVER;
let noteId = 0;

function commit(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function useGui<Value>(select: (current: State) => Value): Value {
  return useSyncExternalStore(
    subscribe,
    () => select(state),
    () => select(SERVER)
  );
}

export function useOn(name: string): boolean {
  return useGui((current) => current.on.has(name));
}

export function isOn(name: string): boolean {
  return state.on.has(name);
}

export function calm(): boolean {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !state.on.has("Animations")
  );
}

function save(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {}
}

function writeMods(on: ReadonlySet<string>) {
  document.documentElement.dataset.mods = [...on].join(" ");
  save(MODS_KEY, [...on].filter((name) => REMEMBERED.has(name)).join(" "));
}

export function boot() {
  if (state.ready) return;
  const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let on: readonly string[] = quiet ? QUIET_ON : DEFAULT_ON;
  let theme: string = DEFAULT_THEME;
  try {
    const mods = window.localStorage.getItem(MODS_KEY);
    if (mods !== null) on = mods.split(" ").filter((name) => REMEMBERED.has(name));
    const saved = window.localStorage.getItem(THEME_KEY)?.split("|")[0];
    if (saved && themeByName(saved)) theme = saved;
  } catch {}
  document.documentElement.dataset.mods = on.join(" ");
  commit({ on: new Set(on), theme, ready: true });
}

export function notify(kind: Note["kind"], name: string) {
  const note = { id: ++noteId, kind, name };
  commit({ notes: [...state.notes.slice(-3), note] });
  window.setTimeout(
    () => commit({ notes: state.notes.filter(({ id }) => id !== note.id) }),
    NOTE_LIFE
  );
}

export function setOn(name: string, next: boolean, quiet = false) {
  if (state.on.has(name) === next) return;
  const on = new Set(state.on);
  if (next) on.add(name);
  else on.delete(name);
  commit({ on });
  writeMods(on);
  if (!quiet) notify(next ? "on" : "off", name);
}

export function setTheme(name: string, quiet = false) {
  const theme = themeByName(name);
  if (!theme) return;
  const vars = themeVars(theme);
  const root = document.documentElement;
  for (const [key, value] of Object.entries(vars)) root.style.setProperty(key, value);
  root.dataset.theme = theme.animated ? "animated" : "";
  commit({ theme: name });
  save(
    THEME_KEY,
    [name, theme.animated ? "animated" : "", ...Object.entries(vars).flat()].join("|")
  );
  if (!quiet) notify("theme", name);
}

export function openDialog(dialog: Exclude<Dialog, null>) {
  commit({ dialog });
}

export function closeDialog(name = state.dialog) {
  if (state.dialog === name) commit({ dialog: null });
}

export function panic() {
  const on = new Set<string>(["HUD"].filter((name) => state.on.has(name)));
  commit({ on });
  writeMods(on);
  setTheme(DEFAULT_THEME, true);
  notify("panic", "Panic");
}

function teleport() {
  const stops = [...document.querySelectorAll<HTMLElement>("main section[id]")];
  const far = stops.filter(
    (stop) => Math.abs(stop.getBoundingClientRect().top) > window.innerHeight * 0.5
  );
  const target = far[Math.floor(Math.random() * far.length)];
  if (!target) return;
  target.scrollIntoView({ behavior: "instant", block: "start" });
  notify("teleport", "Teleport");
}

const ACTIONS: Record<(typeof ACTION_NAMES)[number], () => void> = {
  ClickGUI: () => openDialog("gui"),
  HighJump: () => window.scrollTo({ top: 0 }),
  SnakeGame: () => openDialog("snake"),
  Panic: panic,
  Teleport: teleport,
  CapeManager: () => {
    const capes = document.getElementById("capes");
    if (capes) return capes.scrollIntoView({ block: "start" });
    const locale = pathLocale(window.location.pathname.slice(BASE_PATH.length));
    window.location.assign(asset(localePath("/#capes", locale)));
  },
};

export function toggle(name: string) {
  const action = ACTIONS[name as keyof typeof ACTIONS];
  if (action) action();
  else setOn(name, !state.on.has(name));
}
