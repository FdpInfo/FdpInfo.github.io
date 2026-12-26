"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { moveChoice } from "@/gui/ThemeStrip";
import { notify } from "@/gui/store";
import { asset } from "@/lib/asset";
import { CAPES } from "@/lib/client-data";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import styles from "./Capes.module.css";
import { Player } from "./Player";

const LABELS: Record<string, string> = { owner: "Zywl" };

function capeName(cape: string): string {
  return LABELS[cape] ?? cape[0].toUpperCase() + cape.slice(1);
}

export function Capes() {
  const { capes } = useT("home");
  const [cape, setCape] = useState("owner");
  const [turn, setTurn] = useState(212);
  const start = useRef<{ x: number; turn: number } | null>(null);
  const worn = capeName(cape);

  const move = (event: PointerEvent) => {
    if (start.current) {
      setTurn(start.current.turn + (event.clientX - start.current.x) * 0.55);
    }
  };
  const keys = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -15, ArrowRight: 15 }[event.key];
    if (!step) return;
    event.preventDefault();
    setTurn(turn + step);
  };

  return (
    <section id="capes" className={styles.capes}>
      <div
        className={styles.stage}
        role="slider"
        tabIndex={0}
        aria-label={fill(capes.turn, { name: worn })}
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={Math.round(((turn % 360) + 360) % 360)}
        onKeyDown={keys}
        onPointerDown={(event) => {
          start.current = { x: event.clientX, turn };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={move}
        onPointerUp={() => {
          start.current = null;
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
      >
        <span
          className={styles.name}
          style={{ "--letters": worn.length } as CSSProperties}
          aria-hidden="true"
          translate="no"
        >
          {worn}
        </span>
        <div className={styles.turn} style={{ transform: `rotateX(-9deg) rotateY(${turn}deg)` }}>
          <Player cape={cape} />
        </div>
      </div>
      <div className={styles.choose}>
        <h2 className="title">{fill(capes.title, { count: CAPES.length })}</h2>
        <p className="lead">{capes.lead}</p>
        <div className={styles.rack} role="radiogroup" aria-label={capes.label} onKeyDown={moveChoice}>
          {CAPES.map((name) => (
            <button
              key={name}
              type="button"
              role="radio"
              aria-checked={name === cape}
              tabIndex={name === cape ? 0 : -1}
              onClick={() => {
                setCape(name);
                notify("cape", capeName(name));
              }}
            >
              <img src={asset(`/media/capes/${name}.webp`)} width={200} height={320} alt="" loading="lazy" />
              <span>{capeName(name)}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
