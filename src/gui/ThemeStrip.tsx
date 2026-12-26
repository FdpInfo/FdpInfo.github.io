"use client";

import type { KeyboardEvent } from "react";
import { THEMES } from "@/lib/client-data";
import { useT } from "@/lib/i18n/client";
import { hue, mainColor } from "@/lib/theme";
import { setTheme, useGui } from "./store";
import styles from "./GuiDialog.module.css";

export const WHEEL = [...THEMES].sort((a, b) => {
  const [x, y] = [hue(mainColor(a)), hue(mainColor(b))];
  if (x.s < 0.16 !== y.s < 0.16) return x.s < 0.16 ? 1 : -1;
  return x.h - y.h;
});

export function moveChoice(event: KeyboardEvent<HTMLElement | SVGElement>) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  const all = [
    ...event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]'),
  ];
  const index = all.indexOf(document.activeElement as HTMLElement);
  const next = all[(index + step + all.length) % all.length];
  next.focus();
  next.dispatchEvent(new MouseEvent("click", { bubbles: true }));
}

export function ThemeStrip() {
  const current = useGui((state) => state.theme);
  const { gui } = useT("common");
  return (
    <div className={styles.themes} role="radiogroup" aria-label={gui.themes} data-hold="" onKeyDown={moveChoice}>
      {WHEEL.map(({ name, from, to }) => (
        <button
          key={name}
          type="button"
          role="radio"
          aria-checked={name === current}
          aria-label={name}
          data-tip={name}
          tabIndex={name === current ? 0 : -1}
          style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
          onClick={() => setTheme(name, true)}
        />
      ))}
    </div>
  );
}
