"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { PauseIcon, PlayIcon, StarIcon } from "@/components/icons";
import { calm } from "@/gui/store";
import { asset } from "@/lib/asset";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { pictureOf, type Sky } from "./catalog";
import type { Engine } from "./engine";
import type { Parts } from "./useEngine";
import styles from "./View.module.css";

const TURNS: Record<string, [number, number]> = {
  ArrowLeft: [-6, 0],
  ArrowRight: [6, 0],
  ArrowUp: [0, 5],
  ArrowDown: [0, -5],
};
const START = 4;

type Props = {
  parts: Parts;
  sky: Sky;
  view: Sky["view"];
  engine: Engine | null;
  live: string | null;
  yaw: number | null;
  playing: boolean;
  onTurn: (yaw: number | null) => void;
  onPlay: (playing: boolean) => void;
};

type Hold = { pointer: number; x: number; y: number; time: number; turning: boolean };

function Compass({ tape }: { tape: Parts["tape"] }) {
  const letters = useT("skies").compass.split(" ");
  return (
    <span className={styles.compass} aria-hidden="true">
      <span ref={tape}>
        {[...letters.slice(-2), ...letters, ...letters.slice(0, 2)].map((letter, i) => (
          <i key={i} style={{ "--at": (i - 2) * 45 } as CSSProperties}>
            {letter}
          </i>
        ))}
      </span>
    </span>
  );
}

export function View({ parts, sky, view, engine, live, yaw, playing, onTurn, onPlay }: Props) {
  const text = useT("skies");
  const { id, name, shoots } = sky;
  const [used, setUsed] = useState(false);
  const hold = useRef<Hold | null>(null);
  const look = useRef<HTMLDivElement>(null);
  const covered = live !== id && !engine?.has(id);
  const about = text.about as Record<string, string>;
  const angle = ((Math.round(yaw ?? view.yaw) % 360) + 360) % 360;

  const turn = (to: number) => {
    setUsed(true);
    onTurn(to);
  };

  const down = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    const { pointerId: pointer, clientX: x, clientY: y, timeStamp: time } = event;
    hold.current = { pointer, x, y, time, turning: false };
    event.currentTarget.setPointerCapture(pointer);
  };

  const move = (event: PointerEvent<HTMLElement>) => {
    const { clientX: x, clientY: y, timeStamp: time } = event;
    const box = event.currentTarget.getBoundingClientRect();
    engine?.gaze(((x - box.left) / box.width) * 4 - 2, 2 - ((y - box.top) / box.height) * 4);
    const last = hold.current;
    if (last?.pointer !== event.pointerId || !event.buttons) return;
    const [across, along] = [x - last.x, y - last.y];
    if (!last.turning) {
      if (Math.hypot(across, along) < START) return;
      if (event.pointerType === "touch" && Math.abs(across) < Math.abs(along)) return;
      engine?.grab();
      turn(angle);
    }
    engine?.drag(across, along, (time - last.time) / 1000);
    hold.current = { ...last, x, y, time, turning: true };
  };

  const release = (event: PointerEvent) => {
    const last = hold.current;
    if (last?.pointer !== event.pointerId) return;
    hold.current = null;
    if (last.turning && engine) turn(engine.drop(!calm() && event.timeStamp - last.time < 80));
  };

  const press = (event: KeyboardEvent) => {
    const way = TURNS[event.key];
    if (!way || !engine) return;
    event.preventDefault();
    turn(engine.nudge(...way, calm()));
  };

  return (
    <div className={styles.stage}>
      <canvas ref={parts.canvas} className={styles.canvas} aria-hidden="true" />
      <div ref={parts.view} className={styles.view}>
        {covered ? (
          <img
            key={id}
            className={live ? styles.coming : undefined}
            src={asset(pictureOf(id))}
            width={1280}
            height={720}
            alt=""
            loading="lazy"
            draggable={false}
          />
        ) : null}
        {engine ? (
          <div
            ref={look}
            className={styles.look}
            role="slider"
            tabIndex={0}
            aria-label={fill(text.look, { name })}
            aria-valuemin={0}
            aria-valuemax={359}
            aria-valuenow={angle}
            aria-valuetext={`${angle}°`}
            onPointerDown={down}
            onPointerMove={move}
            onLostPointerCapture={release}
            onPointerLeave={() => engine.gaze(0, 0)}
            onKeyDown={press}
          />
        ) : null}
        {live && !used ? <span className={styles.hint}>{text.hint}</span> : null}
        {live ? <Compass tape={parts.tape} /> : null}
        {engine && yaw !== null ? (
          <button
            type="button"
            className={`${styles.tool} ${styles.back}`}
            aria-label={text.back}
            data-tip={text.back}
            onClick={() => {
              engine.show(id, calm());
              onTurn(null);
              look.current?.focus({ preventScroll: true });
            }}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path
                d="M4 5v5h5M4.600 10a8 8 0 1 1-.4 4.500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.200"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : null}
        <div className={styles.foot}>
          <div className={styles.caption} aria-live="polite">
            <h3 translate="no">{name}</h3>
            <p>{about[id]}</p>
          </div>
          {engine ? (
            <div className={styles.tools}>
              {shoots ? (
                <button
                  type="button"
                  className={`${styles.tool} ${styles.star}`}
                  aria-label={text.star}
                  onClick={() => engine.star()}
                >
                  <StarIcon size={18} />
                  <span>{text.star}</span>
                </button>
              ) : null}
              <button
                type="button"
                className={styles.tool}
                aria-label={playing ? text.pause : text.play}
                data-tip={playing ? text.pause : text.play}
                onClick={() => onPlay(!playing)}
              >
                {playing ? <PauseIcon size={22} /> : <PlayIcon size={22} />}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
