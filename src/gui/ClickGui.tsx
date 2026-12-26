"use client";

import Link from "next/link";
import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import type { Category } from "@/lib/client-data";
import { useHref, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { letterOf } from "@/lib/keys";
import styles from "./ClickGui.module.css";
import { CategoryIcon } from "./icons";
import { LIVE_NAMES, displayName, isActionName } from "./live";
import { Options } from "./options/Options";
import { given } from "./options/values";
import { toggle, useGui } from "./store";

export type PanelData = {
  category: Category;
  names: readonly string[];
  more?: number;
};

type Props = {
  panels: readonly PanelData[];
  about: Record<string, string>;
  total: number;
  onPoint?: (name: string | null) => void;
  scroll?: boolean;
  className?: string;
};

const DRAG = "(min-width: 1100px) and (hover: hover)";

function useHere(total: number) {
  const here = useT("common").here as Record<string, string>;
  return (name: string) =>
    here[name] ? fill(here[name], { count: total }) : null;
}

export function Explanation({
  name,
  about,
  total,
}: {
  name: string;
  about: Record<string, string>;
  total: number;
}) {
  const gui = useT("common").gui;
  const here = useHere(total)(name);
  return (
    <>
      <span data-about="">{about[name]} </span>
      <em>{here ? fill(gui.here, { text: here }) : gui.onlyGame}</em>
    </>
  );
}

function Row({
  name,
  first,
  open,
  onOpen,
  ...props
}: Omit<Props, "panels" | "scroll" | "className"> & {
  name: string;
  first: boolean;
  open: boolean;
  onOpen: () => void;
}) {
  const on = useGui((state) => state.on.has(name));
  const gui = useT("common").gui;
  const action = isActionName(name);
  const settings = useId();
  return (
    <li data-on={on || undefined}>
      <div className={styles.row}>
        <button
          type="button"
          className={styles.toggle}
          aria-pressed={action ? undefined : on}
          data-row={name}
          tabIndex={first ? 0 : -1}
          onClick={() => toggle(name)}
          onContextMenu={(event) => {
            event.preventDefault();
            onOpen();
          }}
          onPointerEnter={() => props.onPoint?.(name)}
          onFocus={() => props.onPoint?.(name)}
        >
          {displayName(name)}
        </button>
        <button
          type="button"
          className={styles.arrow}
          aria-expanded={open}
          aria-controls={open ? settings : undefined}
          aria-label={fill(gui.explain, { name: displayName(name) })}
          tabIndex={-1}
          data-live={LIVE_NAMES.has(name) || undefined}
          onClick={onOpen}
        >
          <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
            <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
      {open ? (
        <div id={settings} className={styles.settings}>
          <p>
            <Explanation name={name} about={props.about} total={props.total} />
          </p>
          <Options name={name} />
        </div>
      ) : null}
    </li>
  );
}

function Panel({
  data,
  children,
  scroll,
}: {
  data: PanelData;
  children: ReactNode;
  scroll?: boolean;
}) {
  const common = useT("common");
  const href = useHref();
  const [folded, setFolded] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const drag = useRef({
    x: 0,
    y: 0,
    startX: 0,
    startY: 0,
    scale: 1,
    active: false,
    moved: false,
  });

  const down = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || !window.matchMedia(DRAG).matches) return;
    const current = drag.current;
    current.active = true;
    current.moved = false;
    current.scale = given("ClickGUI", "Scale", 1);
    current.startX = event.clientX - current.x * current.scale;
    current.startY = event.clientY - current.y * current.scale;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: ReactPointerEvent) => {
    const current = drag.current;
    if (!current.active || !panel.current) return;
    const x = (event.clientX - current.startX) / current.scale;
    const y = (event.clientY - current.startY) / current.scale;
    if (!current.moved && Math.hypot(x - current.x, y - current.y) < 4) return;
    current.moved = true;
    current.x = x;
    current.y = y;
    panel.current.style.translate = `${x}px ${y}px`;
    panel.current.dataset.dragging = "";
  };
  const up = () => {
    drag.current.active = false;
    if (panel.current) delete panel.current.dataset.dragging;
  };

  const name = common.categories[data.category];
  return (
    <section
      ref={panel}
      className={`${styles.panel} ghostly`}
      aria-label={name}
      data-panel={data.category}
    >
      <button
        type="button"
        className={styles.head}
        aria-expanded={!folded}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onClick={() => {
          if (drag.current.moved) drag.current.moved = false;
          else setFolded(!folded);
        }}
      >
        <span className={styles.sign} aria-hidden="true">
          {folded ? "+" : "–"}
        </span>
        {name}
        <CategoryIcon category={data.category} />
      </button>
      {folded ? null : (
        <ul className={scroll ? `${styles.list} ${styles.scroll}` : styles.list} role="list">
          {children}
          {data.more ? (
            <li>
              <Link
                className={styles.more}
                href={href(`/modules/#${data.category}`)}
                aria-label={`${fill(common.gui.more, { count: data.more })}. ${fill(common.gui.moreAria, { category: name })}`}
                tabIndex={-1}
              >
                {fill(common.gui.more, { count: data.more })}
              </Link>
            </li>
          ) : null}
        </ul>
      )}
    </section>
  );
}

function holdScale(gui: HTMLElement) {
  const listening = new AbortController();
  const free = () => {
    gui.style.removeProperty("--gui-scale");
    listening.abort();
  };
  gui.style.setProperty("--gui-scale", String(given("ClickGUI", "Scale", 1)));
  window.addEventListener("pointerup", free, { signal: listening.signal });
  window.addEventListener("pointercancel", free, { signal: listening.signal });
}

export function ClickGui({ panels, about, total, onPoint, scroll, className }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const gui = useT("common").gui;
  const help = useId();

  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, [number, number]> = {
      ArrowDown: [0, 1],
      ArrowUp: [0, -1],
      ArrowRight: [1, 0],
      ArrowLeft: [-1, 0],
    };
    const target = event.target as HTMLElement;
    const row = target.closest<HTMLElement>("[data-row]");
    const alone = !event.ctrlKey && !event.metaKey && !event.altKey;
    if (row && alone && letterOf(event) === "i") {
      setOpen(open === row.dataset.row ? null : row.dataset.row!);
      return;
    }
    const step = steps[event.key];
    if (!step) return;
    const columns = [...event.currentTarget.querySelectorAll<HTMLElement>("[data-panel]")].map(
      (panel) => [
        ...panel.querySelectorAll<HTMLElement>(
          `.${styles.head}, [data-row], .${styles.more}`
        ),
      ]
    );
    const x = columns.findIndex((column) => column.includes(target));
    if (x < 0) return;
    event.preventDefault();
    const y = columns[x].indexOf(target);
    const nextX = (x + step[0] + columns.length) % columns.length;
    const column = columns[nextX];
    const nextY = step[0]
      ? Math.min(y, column.length - 1)
      : (y + step[1] + column.length) % column.length;
    column[nextY]?.focus();
  };

  return (
    <div
      className={`${styles.gui} ${className ?? ""}`}
      role="group"
      aria-label={gui.title}
      aria-describedby={help}
      onKeyDown={keys}
      onPointerDown={(event) => holdScale(event.currentTarget)}
      onPointerLeave={() => onPoint?.(null)}
    >
      <p id={help} hidden>
        {gui.keys}
      </p>
      {panels.map((data) => (
        <Panel key={data.category} data={data} scroll={scroll}>
          {data.names.map((name, index) => (
            <Row
              key={name}
              name={name}
              first={index === 0}
              open={open === name}
              onOpen={() => setOpen(open === name ? null : name)}
              about={about}
              total={total}
              onPoint={onPoint}
            />
          ))}
        </Panel>
      ))}
    </div>
  );
}
