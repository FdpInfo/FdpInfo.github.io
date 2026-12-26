"use client";

import type { KeyboardEvent, RefObject } from "react";
import { asset } from "@/lib/asset";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import styles from "./Cards.module.css";
import { SKIES, TOTAL, isChanged, pictureOf, type Sky, type Values } from "./catalog";

type Props = {
  sky: Sky;
  values: Record<string, Values>;
  list: RefObject<HTMLDivElement | null>;
  onPick: (sky: Sky) => void;
};

function walk(event: KeyboardEvent<HTMLElement>) {
  const all = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')];
  const row = all.filter(({ offsetTop }) => offsetTop === all[0].offsetTop).length;
  const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: row, ArrowUp: -row }[event.key];
  if (!step) return;
  event.preventDefault();
  const next = all[all.indexOf(document.activeElement as HTMLElement) + step];
  next?.focus();
  next?.click();
}

export function Cards({ sky, values, list, onPick }: Props) {
  const text = useT("skies");
  return (
    <div className={styles.cards}>
      <p className={styles.head}>
        <b translate="no">Dynamic Skies</b>
        <span>{fill(text.count, { count: SKIES.length, total: TOTAL })}</span>
      </p>
      <div className={styles.grid}>
        <div ref={list} role="radiogroup" aria-label={text.list} onKeyDown={walk}>
          {SKIES.map((one) => (
            <button
              key={one.id}
              type="button"
              role="radio"
              className={styles.card}
              aria-checked={one === sky}
              tabIndex={one === sky ? 0 : -1}
              data-changed={isChanged(one, values[one.id]) || undefined}
              onClick={() => onPick(one)}
            >
              <img src={asset(pictureOf(one.id, "-small"))} width={320} height={180} alt="" loading="lazy" />
              <span translate="no">{one.name}</span>
            </button>
          ))}
        </div>
        <a className={styles.more} href="#download">
          <b>+{TOTAL - SKIES.length}</b> <span>{text.more}</span>
        </a>
      </div>
    </div>
  );
}
