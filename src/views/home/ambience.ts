"use client";

import { useEffect, useState } from "react";
import { given, useChanged } from "@/gui/options/values";
import { isOn, useOn } from "@/gui/store";

export type Layer = "sky" | "sunset" | "day";

const NAME = "Ambience";
const DAY = 24000;
const STEP = 250;
const FIXED: Record<string, number> = {
  Dawn: 23041,
  Day: 2000,
  Noon: 6000,
  Dusk: 13050,
  Night: 16000,
  Midnight: 18000,
};

const part = (value: number) => Math.min(1, Math.max(0, value));

function layerAt(time: number): Layer {
  if (time >= 23000 || time < 500 || (time >= 11800 && time < 13800)) return "sunset";
  return time < 11800 ? "day" : "sky";
}

function darkAt(time: number): number {
  if (time >= 13800 && time < 23000) return 0.2 + 0.42 * (1 - Math.abs(time - 18000) / 5000);
  if (time >= 23000) return 0.2 * part((24000 - time) / 1000);
  return 0.2 * part((time - 12600) / 1200);
}

function useClock(speed: number): number {
  const [time, setTime] = useState(0);
  useEffect(() => {
    if (!speed) return;
    const timer = window.setInterval(() => {
      if (!isOn("Freeze")) setTime((now) => (now + (speed * STEP) / 50) % DAY);
    }, STEP);
    return () => window.clearInterval(timer);
  }, [speed]);
  return time;
}

export function useAmbience(): { layer: Layer; dark: number; weather: string; tint: string | null } {
  const on = useOn(NAME);
  useChanged(NAME);
  const mode = given(NAME, "Mode", "Custom");
  const speed =
    mode === "Normal"
      ? given(NAME, "TimeSpeed", 150)
      : mode === "Dynamic"
        ? given(NAME, "DynamicSpeed", 20)
        : 0;
  const clock = useClock(on ? speed : 0);

  if (!on) return { layer: "sky", dark: 0, weather: "None", tint: null };
  const weather = given(NAME, "WeatherMode", "None");
  const tint = given(NAME, "WorldColor", false) ? given(NAME, "Color", "#005affff") : null;
  if (mode === "None") return { layer: "sky", dark: 0, weather, tint };
  const time = speed ? clock : (FIXED[mode] ?? (given(NAME, "Time", 6) * 1000) % DAY);
  return { layer: layerAt(time), dark: darkAt(time), weather, tint };
}
