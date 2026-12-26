"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { readCode, toCode, toHsva, type Hsva } from "@/lib/color";
import { useT } from "@/lib/i18n/client";
import styles from "./fields.module.css";
import { usePopup } from "./popup";

const inside = (value: number) => Math.min(1, Math.max(0, value));
const percent = (value: number) => `${Math.round(value * 100)}%`;

type AreaProps = {
  label: string;
  className: string;
  now: number;
  most: number;
  text: string;
  x?: number;
  y: number;
  up?: boolean;
  onMove: (x: number, y: number) => void;
};

function Area({ label, className, now, most, text, x, y, up, onMove }: AreaProps) {
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const { currentTarget: area, pointerId } = event;
    if (event.type === "pointerdown") {
      if (event.button !== 0) return;
      area.setPointerCapture(pointerId);
    } else if (!area.hasPointerCapture(pointerId)) return;
    const box = area.getBoundingClientRect();
    onMove(
      inside((event.clientX - box.left) / box.width),
      inside((event.clientY - box.top) / box.height)
    );
  };

  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.1 : 0.01;
    const across = x === undefined ? 0 : step;
    const along = x === undefined ? (up ? -step : step) : 0;
    const whole: [number, number] = x === undefined ? [0, up ? -1 : 1] : [1, 0];
    const moves: Record<string, [number, number]> = {
      ArrowRight: [across, along],
      ArrowLeft: [-across, -along],
      ArrowDown: [0, step],
      ArrowUp: [0, -step],
      PageDown: [0, 0.1],
      PageUp: [0, -0.1],
      Home: [-whole[0], -whole[1]],
      End: whole,
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    event.stopPropagation();
    onMove(inside((x ?? 0) + move[0]), inside(y + move[1]));
  };

  return (
    <div
      role="slider"
      tabIndex={0}
      className={`${styles.area} ${className}`}
      aria-label={label}
      aria-orientation={x === undefined ? "vertical" : undefined}
      aria-valuemin={0}
      aria-valuemax={most}
      aria-valuenow={now}
      aria-valuetext={text}
      style={{ "--x": x, "--y": y } as CSSProperties}
      onPointerDown={drag}
      onPointerMove={drag}
      onKeyDown={keys}
    >
      <i />
    </div>
  );
}

type Props = {
  label: string;
  value: string;
  described?: string;
  bare?: boolean;
  onOpen?: () => void;
  onChange: (value: string) => void;
};

export function ColorField({ label, value, described, bare, onOpen, onChange }: Props) {
  const { color: text } = useT("common").options;
  const { button, box, open, setOpen } = usePopup<HTMLDivElement>();
  const [color, setColor] = useState<Hsva>(() => toHsva(value));
  const [sent, setSent] = useState(value);
  const [draft, setDraft] = useState<string | null>(null);

  if (sent !== value) {
    setSent(value);
    setColor(toHsva(value));
  }

  useEffect(() => {
    if (open) box.current?.querySelector<HTMLElement>("[role=slider]")?.focus({ preventScroll: true });
  }, [box, open]);

  const send = (next: Hsva) => {
    const code = toCode(next);
    setColor(next);
    setSent(code);
    if (code !== value) onChange(code);
  };
  const move = (part: Partial<Hsva>) => {
    setDraft(null);
    send({ ...color, ...part });
  };
  const close = () => {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  };

  const { h, s, v, a } = color;
  const solid = value.slice(0, 7);
  const code = value.slice(1, /ff$/i.test(value) ? 7 : 9).toUpperCase();
  return (
    <span
      className={styles.color}
      data-bare={bare || undefined}
      style={
        { "--whole": value, "--solid": solid, "--pure": `hsl(${h * 360}deg 100% 50%)` } as CSSProperties
      }
    >
      <button
        ref={button}
        type="button"
        className={styles.swatch}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${label}: #${code}`}
        aria-describedby={described}
        onClick={() => {
          if (!open) onOpen?.();
          setOpen(!open);
        }}
      >
        {bare ? null : <code translate="no">#{code}</code>}
        <i />
      </button>
      {open ? (
        <div
          ref={box}
          popover="manual"
          role="dialog"
          className={`${styles.popup} ${styles.picker}`}
          aria-label={label}
          onKeyDown={(event) => {
            if (event.key === "Tab") return;
            event.stopPropagation();
            if (event.key !== "Escape" && event.key !== "Enter") return;
            event.preventDefault();
            close();
          }}
        >
          <Area
            label={text.shade}
            className={styles.shade}
            now={Math.round(s * 100)}
            most={100}
            text={`${percent(s)}, ${percent(v)}`}
            x={s}
            y={1 - v}
            onMove={(x, y) => move({ s: x, v: 1 - y })}
          />
          <Area
            label={text.hue}
            className={styles.hue}
            now={Math.round(h * 360)}
            most={360}
            text={`${Math.round(h * 360)}°`}
            y={h}
            onMove={(_, y) => move({ h: y })}
          />
          <Area
            label={text.opacity}
            className={styles.opacity}
            now={Math.round(a * 100)}
            most={100}
            text={percent(a)}
            y={1 - a}
            up
            onMove={(_, y) => move({ a: 1 - y })}
          />
          <label className={styles.code}>
            <span aria-hidden="true">#</span>
            <input
              type="text"
              aria-label={text.code}
              value={draft ?? code}
              maxLength={9}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck="false"
              translate="no"
              onFocus={(event) => event.currentTarget.select()}
              onBlur={() => setDraft(null)}
              onChange={({ target }) => {
                setDraft(target.value);
                const read = readCode(target.value, value.slice(7));
                if (read) send(toHsva(read));
              }}
            />
            <i />
          </label>
        </div>
      ) : null}
    </span>
  );
}
