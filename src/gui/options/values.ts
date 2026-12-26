"use client";

import { useSyncExternalStore } from "react";
import type { Value } from "./types";

type Changed = Readonly<Record<string, Value>>;

const KEY = "fdp-options";
const NOTHING: Changed = {};
const listeners = new Set<() => void>();
let saved: Readonly<Record<string, Changed>> = {};

function commit(next: typeof saved) {
  saved = next;
  listeners.forEach((listener) => listener());
}

function keep() {
  try {
    if (Object.keys(saved).length) window.localStorage.setItem(KEY, JSON.stringify(saved));
    else window.localStorage.removeItem(KEY);
  } catch {}
}

export function onOptions(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function read() {
  try {
    const known = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
    const modules = Object.entries(known).filter(([, value]) => value && typeof value === "object");
    commit(Object.fromEntries(modules) as typeof saved);
  } catch {}
}

export function bootOptions() {
  read();
  window.addEventListener("storage", ({ key }) => key === KEY && read());
}

export function useChanged(module: string): Changed {
  return useSyncExternalStore(
    onOptions,
    () => saved[module] ?? NOTHING,
    () => NOTHING
  );
}

export function wasChanged(module: string, ...keys: string[]): boolean {
  const changed = saved[module];
  return changed !== undefined && keys.some((key) => key in changed);
}

export function untouched(module: string): boolean {
  return !(module in saved);
}

function alike(value: unknown, sample: Value): boolean {
  if (typeof sample === "number") return Number.isFinite(value);
  if (!Array.isArray(sample)) return typeof value === typeof sample;
  return Array.isArray(value) && value.length === sample.length && value.every(Number.isFinite);
}

export function given(module: string, key: string, fallback: boolean): boolean;
export function given(module: string, key: string, fallback: number): number;
export function given(module: string, key: string, fallback: string): string;
export function given(module: string, key: string, fallback: [number, number]): [number, number];
export function given(module: string, key: string, fallback: Value): Value {
  const value = saved[module]?.[key];
  return value !== undefined && alike(value, fallback) ? value : fallback;
}

export function between([low, high]: [number, number]): number {
  return low + Math.random() * (high - low);
}

export function setOption(module: string, key: string, value: Value | null) {
  const { [key]: _, ...rest } = saved[module] ?? NOTHING;
  const changed = value === null ? rest : { ...rest, [key]: value };
  const { [module]: __, ...others } = saved;
  commit(Object.keys(changed).length ? { ...others, [module]: changed } : others);
  keep();
}

export function resetOptions(module: string) {
  const { [module]: _, ...others } = saved;
  commit(others);
  keep();
}
