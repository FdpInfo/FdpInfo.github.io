"use client";

import { useMemo, type CSSProperties } from "react";
import { useT } from "@/lib/i18n/client";
import styles from "./Hud.module.css";
import { displayName } from "./live";
import { useGui, useOn } from "./store";

const LETTERS: Record<number, string> = {
  26: "ijl",
  28: "I",
  35: "t",
  39: "f",
  40: "r",
  42: "1",
  54: "*",
  55: "s",
  57: "Lakxz",
  58: "7Jc",
  59: "Fevy",
  61: "5Ehnou",
  62: "2bdpq",
  63: "g",
  64: "3689",
  65: "PRSZ",
  66: "0BT",
  67: "4",
  70: "K",
  71: "Y",
  72: "DX",
  73: "AV",
  74: "CU",
  75: "GH",
  76: "N",
  77: "OQ",
  84: "w",
  90: "m",
  92: "M",
  102: "W",
};

const ADVANCE = new Map(
  Object.entries(LETTERS).flatMap(([width, letters]) =>
    [...letters].map((letter) => [letter, Number(width)] as const)
  )
);

function widthOf(text: string): number {
  return [...text].reduce((sum, letter) => sum + (ADVANCE.get(letter) ?? 60), 0);
}

export function ArrayList({ className }: { className?: string }) {
  const on = useGui((state) => state.on);
  const shown = useOn("HUD");
  const label = useT("common").gui.arrayList;

  const rows = useMemo(
    () =>
      [...on]
        .map((name) => ({ name, text: displayName(name) }))
        .map((row) => ({ ...row, width: widthOf(row.text) }))
        .sort((a, b) => b.width - a.width || a.text.localeCompare(b.text)),
    [on]
  );

  if (!shown) return null;
  return (
    <ul className={`${styles.list} ${className ?? ""}`} aria-label={label} role="list" data-hud="">
      {rows.map(({ name, text, width }, index) => {
        const next = rows[index + 1];
        return (
          <li
            key={name}
            style={
              {
                "--i": index,
                "--w": `${width / 100}em`,
                "--step": next ? `${(width - next.width) / 100}em` : "100%",
              } as CSSProperties
            }
          >
            {text}
          </li>
        );
      })}
    </ul>
  );
}
