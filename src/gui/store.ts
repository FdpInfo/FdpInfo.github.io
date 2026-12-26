"use client";

import { useSyncExternalStore } from "react";
import { BASE_PATH, asset } from "@/lib/asset";
import { MODULES, themeByName } from "@/lib/client-data";
import { localePath, pathLocale } from "@/lib/i18n/config";
import type { FileKind } from "@/lib/direct";
import type { ProductKey } from "@/lib/products";
import { CYCLE, DEFAULT_THEME, THEME_KEY, themeVars } from "@/lib/theme";
import {
  DEFAULT_ON,
  MODS_KEY,
  QUIET_ON,
  REMEMBERED,
  type ACTION_NAMES,
} from "./live";
import { FIRST } from "./options/acts";
import { bootPaint } from "./options/paint";
import { bootOptions, given, setOption, untouched } from "./options/values";

export type Note = {
  id: number;
  kind: "on" | "off" | "theme" | "kill" | "panic" | "cape" | "teleport" | "spam" | "help";
  name: string;
};

export type Dialog = "gui" | "search" | "menu" | "snake" | "leave" | null;

export type Leaving = { id: number; product: ProductKey; corner: boolean; kind?: FileKind };

type State = {
  on: ReadonlySet<string>;
  theme: string;
  auto: boolean;
  dialog: Dialog;
  leaving: Leaving | null;
  stayed: boolean;
  here: boolean;
  notes: readonly Note[];
  ready: boolean;
};

const SERVER: State = {
  on: new Set(DEFAULT_ON),
  theme: DEFAULT_THEME,
  auto: true,
  dialog: null,
  leaving: null,
  stayed: false,
  here: false,
  notes: [],
  ready: false,
};

const NOTE_LIFE = 2600;
const REDUCED = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();
let state = SERVER;
let noteId = 0;
let leaveId = 0;
let changes = 0;
let departing = false;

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

function changing({ auto, on }: State): boolean {
  return auto && on.has("Animations") && !on.has("Freeze");
}

export function useChanging(): boolean {
  return useGui(changing);
}

const reduced = () => window.matchMedia(REDUCED).matches;

export function calm(): boolean {
  return reduced() || !state.on.has("Animations");
}

function watchReduced(listener: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

export function useCalm(): boolean {
  const animations = useOn("Animations");
  const quiet = useSyncExternalStore(watchReduced, reduced, () => false);
  return quiet || !animations;
}

function save(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {}
}

function savedMods(): string[] | null {
  try {
    const mods = window.localStorage.getItem(MODS_KEY);
    return mods === null ? null : mods.split(" ").filter((name) => REMEMBERED.has(name));
  } catch {
    return null;
  }
}

function followTabs({ key }: StorageEvent) {
  const kept = key === MODS_KEY ? savedMods() : null;
  if (!kept) return;
  const on = [...kept, ...[...state.on].filter((name) => !REMEMBERED.has(name))];
  document.documentElement.dataset.mods = on.join(" ");
  commit({ on: new Set(on) });
}

function writeMods(on: ReadonlySet<string>) {
  document.documentElement.dataset.mods = [...on].join(" ");
  save(MODS_KEY, [...on].filter((name) => REMEMBERED.has(name)).join(" "));
}

export function boot() {
  if (state.ready) return;
  const on = savedMods() ?? (reduced() ? QUIET_ON : DEFAULT_ON);
  let theme: string = DEFAULT_THEME;
  let auto = true;
  try {
    const saved = window.localStorage.getItem(THEME_KEY)?.split("|")[0];
    if (saved && themeByName(saved)) {
      theme = saved;
      auto = false;
    }
  } catch {}
  document.documentElement.dataset.mods = on.join(" ");
  bootOptions();
  bootPaint();
  commit({ on: new Set(on), theme, auto, ready: true });
  window.addEventListener("storage", followTabs);
  if (!auto && !document.documentElement.style.getPropertyValue("--c1-top")) wear(theme, false);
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
  if (next && name in FIRST && untouched(name)) setOption(name, ...FIRST[name]);
  const on = new Set(state.on);
  if (next) on.add(name);
  else on.delete(name);
  commit({ on });
  writeMods(on);
  if (!quiet) notify(next ? "on" : "off", name);
}

function wear(name: string, auto: boolean) {
  const theme = themeByName(name);
  if (!theme) return;
  changes++;
  const vars = themeVars(theme);
  const root = document.documentElement;
  root.toggleAttribute("data-auto", auto);
  for (const [key, value] of Object.entries(vars)) root.style.setProperty(key, value);
  root.dataset.theme = theme.animated ? "animated" : "";
  commit({ theme: name, auto });
  save(
    THEME_KEY,
    auto
      ? null
      : [name, theme.animated ? "animated" : "", ...Object.entries(vars).flat()].join("|")
  );
}

export function themeChanges(): number {
  return changes;
}

export function setTheme(name: string, quiet = false) {
  wear(name, false);
  if (!quiet) notify("theme", name);
}

function watchPace() {
  const { dataset } = document.documentElement;
  if ("snap" in dataset) return;
  const start = performance.now();
  let frames = 0;
  const count = () => {
    frames++;
    const spent = performance.now() - start;
    if (spent < 400) requestAnimationFrame(count);
    else if (frames < 12 && spent < 1500) dataset.snap = "";
  };
  requestAnimationFrame(count);
}

export function nextTheme() {
  const index = (CYCLE as readonly string[]).indexOf(state.theme);
  wear(CYCLE[(index + 1) % CYCLE.length], true);
  watchPace();
}

export function switchAuto() {
  if (changing(state)) return wear(state.theme, false);
  setOn("Freeze", false, true);
  setOn("Animations", true, true);
  nextTheme();
}

export function openDialog(dialog: Exclude<Dialog, "leave" | null>) {
  if (state.dialog === "leave") stopLeaving();
  commit({ dialog });
}

export function closeDialog(name = state.dialog) {
  if (state.dialog !== name) return;
  if (name === "leave") stopLeaving();
  else commit({ dialog: null });
}

export function pressMenuKey(typing: boolean) {
  if (state.dialog === "gui") closeDialog("gui");
  else if (!typing) openDialog("gui");
}

export function leave(product: ProductKey, corner = false, kind?: FileKind) {
  if (corner && (state.stayed || state.dialog === "leave")) return;
  commit({
    leaving: { id: ++leaveId, product, corner, kind },
    dialog: corner ? state.dialog : "leave",
  });
}

export function depart(url: string) {
  departing = true;
  window.location.assign(url);
}

function remain() {
  if (departing) window.stop();
  departing = false;
}

export function stayHere() {
  remain();
  commit({ stayed: true, here: true });
}

export function filesHere(): boolean {
  return state.here && state.leaving !== null;
}

export function stopLeaving(stayed = true) {
  remain();
  commit({ leaving: null, stayed, dialog: state.dialog === "leave" ? null : state.dialog });
}

export function turnPage() {
  stopLeaving(false);
  commit({ here: false });
}

function panics(name: string, mode: string): boolean {
  const { category } = MODULES.find((module) => module.name === name)!;
  if (mode === "NonVisual") return category !== "visual";
  if (mode === "All") return true;
  return given("Panic", category[0].toUpperCase() + category.slice(1), category !== "client");
}

export function panic() {
  const mode = given("Panic", "Mode", "All");
  const on = new Set([...state.on].filter((name) => name === "HUD" || !panics(name, mode)));
  commit({ on });
  writeMods(on);
  if (mode === "All") {
    wear(DEFAULT_THEME, false);
    save(THEME_KEY, null);
  }
  if (given("Panic", "Notify", true)) notify("panic", mode);
}

function teleport() {
  const stops = [...document.querySelectorAll<HTMLElement>("main section")];
  const far = stops.filter(
    (stop) => Math.abs(stop.getBoundingClientRect().top) > window.innerHeight * 0.5
  );
  const target = far[Math.floor(Math.random() * far.length)];
  closeDialog();
  if (!target) return;
  setOn("AutoWalk", false, true);
  target.scrollIntoView({ behavior: "instant", block: "start" });
  notify("teleport", "Teleport");
}

function visit(id: string) {
  closeDialog();
  setOn("AutoWalk", false, true);
  const section = document.getElementById(id);
  if (section) return section.scrollIntoView({ block: "start" });
  const locale = pathLocale(window.location.pathname.slice(BASE_PATH.length));
  window.location.assign(asset(localePath(`/#${id}`, locale)));
}

const ACTIONS: Record<(typeof ACTION_NAMES)[number], () => void> = {
  ClickGUI: () => openDialog("gui"),
  HighJump: () => {
    closeDialog();
    setOn("AutoWalk", false, true);
    window.scrollTo({ top: 0 });
  },
  SnakeGame: () => openDialog("snake"),
  Panic: panic,
  Teleport: teleport,
  CapeManager: () => visit("capes"),
  HudDesigner: () => visit("hud"),
};

export function toggle(name: string) {
  const action = ACTIONS[name as keyof typeof ACTIONS];
  if (action) action();
  else setOn(name, !state.on.has(name));
}
