"use client";

import type { CSSProperties } from "react";
import { given, useChanged } from "@/gui/options/values";
import { useOn } from "@/gui/store";
import styles from "./Fireflies.module.css";

const FIREFLIES = Array.from({ length: 48 }, (_, index) => ({
  "--x": `${(index * 37 + 11) % 97}%`,
  "--y": `${(index * 53 + 7) % 72}%`,
  "--t": `${5 + ((index * 7) % 6)}s`,
  "--d": `${-((index * 13) % 9)}s`,
}));

export function Fireflies() {
  const on = useOn("FireFlies");
  useChanged("FireFlies");
  if (!on) return null;
  const count = Math.round(48 / given("FireFlies", "SpawnDelay", 3));
  return FIREFLIES.slice(0, count).map((style, index) => (
    <i key={index} className={styles.firefly} style={style as CSSProperties} aria-hidden="true" />
  ));
}
