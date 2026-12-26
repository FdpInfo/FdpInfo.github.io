"use client";

import dynamic from "next/dynamic";
import {
  useId,
  useMemo,
  useRef,
  type ComponentType,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ColorField } from "@/components/fields/ColorField";
import { Select } from "@/components/fields/Select";
import { useLocale, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { normalize } from "@/lib/search";
import { isActionName } from "../live";
import { setOn } from "../store";
import { ACTS, SILENT } from "./acts";
import { useModuleOptions } from "./data";
import styles from "./Options.module.css";
import { scaleOf } from "./scale";
import { flat, keyOf, type Entry, type Option, type Value } from "./types";
import { resetOptions, setOption, useChanged } from "./values";
import { shown, type Read } from "./when";

type Bench = {
  read: Read;
  acts: readonly string[];
  wide: boolean;
  english: boolean;
  query: string;
  small: boolean;
  change: (option: Option, value: Value) => void;
};

const FEW = 9;

const Nothing = () => null;

const PREVIEWS: Record<string, ComponentType<{ read: Read; wide: boolean }>> = {
  Animations: dynamic(
    () =>
      import("../sword/Sword").then(
        ({ Sword }) => Sword,
        () => Nothing
      ),
    { ssr: false }
  ),
};

function usable(option: Option, value: Value | undefined): value is Value {
  switch (option.kind) {
    case "switch":
      return typeof value === "boolean";
    case "whole":
    case "decimal":
      return typeof value === "number" && value >= option.min && value <= option.max;
    case "wholes":
    case "decimals":
      return (
        Array.isArray(value) &&
        value.length === 2 &&
        value.every((end) => typeof end === "number" && end >= option.min && end <= option.max)
      );
    case "choice":
      return option.choices.includes(value as string);
    case "choices":
      return Array.isArray(value) && value.every((one) => option.choices.includes(one as string));
    case "color":
      return typeof value === "string" && /^#[\da-f]{8}$/i.test(value);
    default:
      return typeof value === "string";
  }
}

function same(a: Value, b: Value | undefined): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function Name({ option, bench }: { option: Option; bench: Bench }) {
  const { options: text } = useT("common");
  const acts = bench.acts.includes(keyOf(option));
  const found = bench.query && normalize(option.name).includes(bench.query);
  const parts = option.name.replace(/([a-z\d])(?=[A-Z])|([-_.])/g, "$&\n").split("\n");
  return (
    <span
      className={styles.name}
      translate="no"
      data-tip={(bench.english && !bench.wide && option.about) || undefined}
      data-found={found || undefined}
    >
      {parts.map((part, index) => (
        <span key={index}>
          {index ? <wbr /> : null}
          {part}
        </span>
      ))}
      {acts ? <i className={styles.dot} data-tip={text.acts} /> : null}
    </span>
  );
}

type Ranged = Extract<Option, { min: number }>;

function useScale({ min, max, kind }: Ranged) {
  return useMemo(() => {
    const scale = scaleOf(min, max, kind.startsWith("whole"));
    return { ...scale, place: (value: number) => `${(scale.at(value) / scale.last) * 100}%` };
  }, [min, max, kind]);
}

type RailProps = {
  from: string;
  to: string;
  children: ReactNode;
  onSlide?: (event: PointerEvent<HTMLSpanElement>) => void;
};

const keepFocus = (event: MouseEvent) => {
  if (event.target === event.currentTarget) event.preventDefault();
};

function Rail({ from, to, children, onSlide }: RailProps) {
  return (
    <span
      className={styles.track}
      style={{ "--from": from, "--to": to } as CSSProperties}
      onMouseDown={onSlide && keepFocus}
      onPointerDown={onSlide}
      onPointerMove={onSlide}
      onPointerUp={onSlide}
    >
      {children}
    </span>
  );
}

type Scale = ReturnType<typeof useScale>;

function valueAt(scale: Scale, start: number, position: number): number {
  return position === scale.at(start) ? start : scale.value(position);
}

type SliderProps = {
  label: string;
  described?: string;
  option: Ranged;
  scale: Scale;
  value: number;
  start: number;
  over?: boolean;
  onChange: (value: number) => void;
};

function Slider({ label, described, option, scale, value, start, over, onChange }: SliderProps) {
  const { suffix } = option;
  return (
    <input
      type="range"
      aria-label={label}
      aria-describedby={described}
      aria-valuetext={`${value}${suffix ? ` ${suffix}` : ""}`}
      min={0}
      max={scale.last}
      value={scale.at(value)}
      data-over={over || undefined}
      onChange={(event) => onChange(valueAt(scale, start, Number(event.target.value)))}
    />
  );
}

type Single = Extract<Option, { kind: "whole" | "decimal" }>;
type Double = Extract<Option, { kind: "wholes" | "decimals" }>;

function One({
  option,
  value,
  described,
  onChange,
}: {
  option: Single;
  value: number;
  described?: string;
  onChange: (value: Value) => void;
}) {
  const scale = useScale(option);
  return (
    <Rail from="0%" to={scale.place(value)}>
      <Slider
        label={option.name}
        described={described}
        option={option}
        scale={scale}
        value={value}
        start={option.value}
        onChange={onChange}
      />
    </Rail>
  );
}

function Two({
  option,
  value: [low, high],
  described,
  onChange,
}: {
  option: Double;
  value: [number, number];
  described?: string;
  onChange: (value: Value) => void;
}) {
  const { options: text } = useT("common");
  const scale = useScale(option);
  const held = useRef(0);

  const moves = [
    (next: number) => onChange([next, Math.max(next, high)]),
    (next: number) => onChange([Math.min(next, low), next]),
  ];

  const slide = (event: PointerEvent<HTMLSpanElement>) => {
    const { currentTarget: rail, pointerId, pointerType, type } = event;
    const mouse = pointerType === "mouse";
    const pressed =
      event.target === rail &&
      event.button === 0 &&
      type === (mouse ? "pointerdown" : "pointerup");
    if (!pressed && !(mouse && rail.hasPointerCapture(pointerId))) return;
    const { left, width } = rail.getBoundingClientRect();
    const share = Math.min(1, Math.max(0, (event.clientX - left) / width));
    const position = Math.round(share * scale.last);
    if (pressed) {
      const [below, above] = [low, high].map((end) => Math.abs(scale.at(end) - position));
      held.current = below < above || (below === above && position < scale.at(low)) ? 0 : 1;
      rail.querySelectorAll("input")[held.current].focus({ preventScroll: true });
      if (mouse) rail.setPointerCapture(pointerId);
    }
    moves[held.current](valueAt(scale, option.value[held.current], position));
  };

  return (
    <Rail from={scale.place(low)} to={scale.place(high)} onSlide={slide}>
      <Slider
        label={fill(text.from, { name: option.name })}
        described={described}
        option={option}
        scale={scale}
        value={low}
        start={option.value[0]}
        over={scale.at(low) > scale.last / 2}
        onChange={moves[0]}
      />
      <Slider
        label={fill(text.to, { name: option.name })}
        described={described}
        option={option}
        scale={scale}
        value={high}
        start={option.value[1]}
        onChange={moves[1]}
      />
    </Rail>
  );
}

function Control({ option, bench }: { option: Option; bench: Bench }) {
  const { options: text } = useT("common");
  const id = useId();
  const value = bench.read(keyOf(option));
  const change = (next: Value) => bench.change(option, next);
  const name = <Name option={option} bench={bench} />;
  const about =
    bench.english && option.about ? (
      <span className={styles.about} id={id} hidden={!bench.wide}>
        {option.about}
      </span>
    ) : null;
  const described = about ? id : undefined;

  switch (option.kind) {
    case "switch":
      return (
        <div className={styles.option} data-tips="">
          <button
            type="button"
            role="switch"
            className={styles.line}
            aria-checked={value === true}
            aria-describedby={described}
            onClick={() => change(!value)}
          >
            {name}
            <i className={styles.switch} />
          </button>
          {about}
        </div>
      );
    case "whole":
    case "decimal":
      return (
        <div className={styles.option} data-tips="">
          <label>
            <span className={styles.line}>
              {name}
              <output>
                {String(value)}
                {option.suffix ? ` ${option.suffix}` : ""}
              </output>
            </span>
            <One option={option} value={value as number} described={described} onChange={change} />
          </label>
          {about}
        </div>
      );
    case "wholes":
    case "decimals": {
      const [low, high] = value as [number, number];
      return (
        <div className={styles.option} data-tips="" role="group" aria-label={option.name}>
          <span className={styles.line}>
            {name}
            <output>
              {low} – {high}
              {option.suffix ? ` ${option.suffix}` : ""}
            </output>
          </span>
          <Two option={option} value={[low, high]} described={described} onChange={change} />
          {about}
        </div>
      );
    }
    case "choice":
      return (
        <div className={styles.option} data-tips="">
          <span className={styles.line}>{name}</span>
          <Select
            label={option.name}
            value={value as string}
            choices={option.choices}
            described={described}
            onChange={change}
          />
          {about}
        </div>
      );
    case "choices": {
      const chosen = value as string[];
      return (
        <div className={styles.option} data-tips="" role="group" aria-label={option.name}>
          <span className={styles.line}>{name}</span>
          <span className={styles.many}>
            {option.choices.map((choice) => (
              <button
                key={choice}
                type="button"
                translate="no"
                aria-pressed={chosen.includes(choice)}
                onClick={() =>
                  change(option.choices.filter((one) => chosen.includes(one) !== (one === choice)))
                }
              >
                {choice}
              </button>
            ))}
          </span>
          {about}
        </div>
      );
    }
    case "color":
      return (
        <div className={styles.option} data-tips="">
          <span className={styles.line}>
            {name}
            <ColorField
              label={option.name}
              value={value as string}
              described={described}
              onChange={change}
            />
          </span>
          {about}
        </div>
      );
    case "text":
      return (
        <div className={styles.option} data-tips="">
          <label>
            <span className={styles.line}>{name}</span>
            <input
              type="text"
              aria-label={option.name}
              value={value as string}
              maxLength={120}
              autoComplete="off"
              spellCheck="false"
              aria-describedby={described}
              onChange={(event) => change(event.target.value)}
            />
          </label>
          {about}
        </div>
      );
    default:
      return (
        <div className={styles.option} data-tips="">
          <span className={styles.line}>
            {name}
            <em>{text.inGame}</em>
          </span>
          {about}
        </div>
      );
  }
}

function List({ entries, bench }: { entries: readonly Entry[]; bench: Bench }): ReactNode {
  return entries.map((entry) => {
    if (!shown(entry, bench.read)) return null;
    if (!("group" in entry)) return <Control key={keyOf(entry)} option={entry} bench={bench} />;
    const inside = flat(entry.options);
    const list = <List entries={entry.options} bench={bench} />;
    if (bench.wide) {
      return (
        <section key={`group ${entry.group}`} className={styles.group}>
          <h4 translate="no">{entry.group}</h4>
          {list}
        </section>
      );
    }
    const open = bench.small || inside.some((option) => bench.acts.includes(keyOf(option)));
    return (
      <details key={`group ${entry.group}`} className={styles.group} open={open}>
        <summary translate="no">{entry.group}</summary>
        {list}
      </details>
    );
  });
}

function count(entries: readonly Entry[], read: Read): number {
  return entries
    .filter((entry) => shown(entry, read))
    .reduce((sum, entry) => sum + ("group" in entry ? count(entry.options, read) : 1), 0);
}

export function Options({
  name,
  wide = false,
  query = "",
}: {
  name: string;
  wide?: boolean;
  query?: string;
}) {
  const { options: text } = useT("common");
  const { locale } = useLocale();
  const { entries, failed, retry } = useModuleOptions(name);
  const changed = useChanged(name);
  const box = useRef<HTMLDivElement>(null);
  const all = useMemo(() => flat(entries ?? []), [entries]);
  const known = useMemo(() => new Map(all.map((option) => [keyOf(option), option])), [all]);
  const small = useMemo(
    () => count(entries ?? [], (key) => known.get(key)?.value) <= FEW,
    [entries, known]
  );

  if (failed) {
    return (
      <div className={styles.state} role="alert" data-wide={wide || undefined}>
        <span>{text.failed}</span>
        <button type="button" onClick={retry}>
          {text.retry}
        </button>
      </div>
    );
  }
  if (!all.length) {
    return (
      <p className={styles.state} role="status" data-wide={wide || undefined}>
        {entries ? text.none : text.loading}
      </p>
    );
  }

  const Preview = PREVIEWS[name];
  const acts = ACTS[name] ?? [];
  const read: Read = (key) => {
    const option = known.get(key);
    if (!option) return undefined;
    return usable(option, changed[key]) ? changed[key] : option.value;
  };
  const visible = count(entries!, read);
  const bench: Bench = {
    read,
    acts,
    wide,
    query,
    english: locale === "en",
    small: small || Boolean(Preview),
    change(option, value) {
      const key = keyOf(option);
      const back = option.kind !== "color" && same(value, option.value);
      setOption(name, key, back ? null : value);
      if (acts.includes(key) && !isActionName(name) && !SILENT.has(name)) setOn(name, true);
    },
  };

  return (
    <div
      ref={box}
      className={styles.options}
      role="group"
      tabIndex={-1}
      aria-label={fill(text.label, { name })}
      data-wide={wide || undefined}
      data-preview={Preview ? "" : undefined}
    >
      {Preview ? <Preview read={read} wide={wide} /> : null}
      <div className={styles.list}>
        <List entries={entries!} bench={bench} />
      </div>
      <div className={styles.foot}>
        {acts.length ? (
          <span className={styles.legend}>
            <i className={styles.dot} />
            {text.acts}
          </span>
        ) : null}
        {visible < all.length ? (
          <span>{fill(text.hidden, { count: all.length - visible })}</span>
        ) : null}
        {Object.keys(changed).length ? (
          <button
            type="button"
            onClick={() => {
              box.current?.focus({ preventScroll: true });
              resetOptions(name);
            }}
          >
            {text.reset}
          </button>
        ) : null}
      </div>
    </div>
  );
}
