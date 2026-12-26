"use client";

import type { CSSProperties } from "react";
import { useOn } from "@/gui/store";
import styles from "./Fireflies.module.css";

const FIREFLIES = Array.from({ length: 16 }, (_, index) => ({
  "--x": `${(index * 37 + 11) % 97}%`,
  "--y": `${(index * 53 + 7) % 72}%`,
  "--t": `${5 + ((index * 7) % 6)}s`,
  "--d": `${-((index * 13) % 9)}s`,
}));

export function Fireflies() {
  if (!useOn("FireFlies")) return null;
  return FIREFLIES.map((style, index) => (
    <i key={index} className={styles.firefly} style={style as CSSProperties} aria-hidden="true" />
  ));
}
