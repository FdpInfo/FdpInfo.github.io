"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { moveChoice } from "@/gui/ThemeStrip";
import { notify } from "@/gui/store";
import { asset } from "@/lib/asset";
import { CAPES } from "@/lib/client-data";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { isPlayerName, skinOf, type Skin } from "@/lib/skin";
import styles from "./Capes.module.css";
import { DEFAULT_SKIN, Player } from "./Player";

const FIRST = "owner";
const LABELS: Record<string, string> = { [FIRST]: "Zywl" };
const RACK = [FIRST, ...CAPES.filter((name) => name !== FIRST)];
const BACK = 212;

type Search = { name: string; state: "idle" | "loading" | "missing" | "worn" };

function capeName(cape: string): string {
  return LABELS[cape] ?? cape[0].toUpperCase() + cape.slice(1);
}

function useTurn() {
  const model = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; turn: number } | null>(null);
  const [turn, setTurn] = useState(BACK);
  const [free, setFree] = useState(true);
  const [dragging, setDragging] = useState(false);

  const hold = (): number => {
    if (!free || !model.current) return turn;
    const now = Number(getComputedStyle(model.current).rotate.match(/-?[\d.]+(?=deg)/)?.[0] ?? turn);
    setTurn(now);
    setFree(false);
    return now;
  };

  return {
    turn,
    model: {
      ref: model,
      "data-free": free || undefined,
      "data-dragging": dragging || undefined,
      style: { "--turn": `${turn}deg` } as CSSProperties,
    },
    release: () => {
      hold();
      setFree(true);
    },
    face: (angle: number) => {
      const now = hold();
      const away = ((((angle - now) % 360) + 540) % 360) - 180;
      requestAnimationFrame(() => setTurn(now + away));
    },
    handlers: {
      onKeyDown: (event: KeyboardEvent) => {
        const step = { ArrowLeft: -15, ArrowRight: 15 }[event.key];
        if (!step) return;
        event.preventDefault();
        setTurn(hold() + step);
      },
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        drag.current = { x: event.clientX, turn: hold() };
        setDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
      },
      onPointerMove: (event: PointerEvent) => {
        if (drag.current) setTurn(drag.current.turn + (event.clientX - drag.current.x) * 0.55);
      },
      onPointerUp: () => {
        drag.current = null;
        setDragging(false);
      },
      onPointerCancel: () => {
        drag.current = null;
        setDragging(false);
      },
    },
  };
}

export function Capes() {
  const { capes } = useT("home");
  const [cape, setCape] = useState(FIRST);
  const [skin, setSkin] = useState<Skin>(DEFAULT_SKIN);
  const [search, setSearch] = useState<Search>({ name: "", state: "idle" });
  const { turn, model, release, face, handlers } = useTurn();
  const latest = useRef(0);
  const worn = capeName(cape);

  const find = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("player")).trim();
    if (!name) return;
    if (!isPlayerName(name)) return setSearch({ name, state: "missing" });
    const request = ++latest.current;
    setSearch({ name, state: "loading" });
    try {
      const found = await skinOf(name);
      if (request !== latest.current) return;
      setSkin(found);
      setSearch({ name, state: "worn" });
      release();
    } catch {
      if (request === latest.current) setSearch({ name, state: "missing" });
    }
  };

  const status = {
    idle: "",
    loading: capes.own.loading,
    missing: capes.own.missing,
    worn: capes.own.worn,
  }[search.state];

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
        {...handlers}
      >
        <span
          className={styles.name}
          style={{ "--letters": worn.length } as CSSProperties}
          aria-hidden="true"
          translate="no"
        >
          {worn}
        </span>
        <div className={styles.tilt}>
          <div className={styles.turn} {...model}>
            <Player cape={cape} skin={skin} />
          </div>
        </div>
      </div>
      <div className={styles.choose}>
        <h2 className="title">{fill(capes.title, { count: CAPES.length })}</h2>
        <p className="lead">{capes.lead}</p>
        <div className={styles.rack} role="radiogroup" aria-label={capes.label} onKeyDown={moveChoice}>
          {RACK.map((name) => (
            <button
              key={name}
              type="button"
              role="radio"
              aria-checked={name === cape}
              tabIndex={name === cape ? 0 : -1}
              onClick={() => {
                setCape(name);
                face(BACK);
                notify("cape", capeName(name));
              }}
            >
              <img src={asset(`/media/capes/${name}.webp`)} width={200} height={320} alt="" loading="lazy" />
              <span>{capeName(name)}</span>
            </button>
          ))}
        </div>
        <form className={styles.own} onSubmit={find}>
          <label htmlFor="player">{capes.own.title}</label>
          <div>
            <input
              id="player"
              name="player"
              type="text"
              maxLength={16}
              placeholder={capes.own.name}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              aria-describedby="player-note"
            />
            <button type="submit" className="btn btn--plain" aria-disabled={search.state === "loading"}>
              {capes.own.wear}
            </button>
          </div>
          <p id="player-note">
            <span role="status">{status ? fill(status, { name: search.name }) : ""}</span>
            {status ? null : capes.own.note}
            {search.state === "worn" ? (
              <button
                type="button"
                onClick={() => {
                  setSkin(DEFAULT_SKIN);
                  setSearch({ name: "", state: "idle" });
                }}
              >
                {capes.own.reset}
              </button>
            ) : null}
          </p>
        </form>
      </div>
    </section>
  );
}
