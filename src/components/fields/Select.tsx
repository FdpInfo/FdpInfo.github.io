"use client";

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { usePopup } from "./popup";
import styles from "./fields.module.css";

const PAUSE = 700;
const PAGE = 8;

type Props = {
  label: string;
  value: string;
  choices: readonly string[];
  described?: string;
  onChange: (value: string) => void;
};

export function Select({ label, value, choices, described, onChange }: Props) {
  const id = useId();
  const { button, box, open, setOpen } = usePopup<HTMLDivElement>();
  const [active, setActive] = useState(0);
  const typed = useRef({ text: "", at: 0 });
  const current = Math.max(0, choices.indexOf(value));
  const last = choices.length - 1;

  useLayoutEffect(() => {
    const list = box.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (!open || !list || !item) return;
    const [top, bottom] = [item.offsetTop, item.offsetTop + item.offsetHeight];
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = bottom - list.clientHeight;
    }
  }, [box, open, active]);

  const show = (index = current) => {
    setActive(index);
    setOpen(true);
  };
  const pick = (index: number) => {
    setOpen(false);
    if (index !== current) onChange(choices[index]);
  };

  const find = (letter: string): number => {
    const now = performance.now();
    const text = (now - typed.current.at < PAUSE ? typed.current.text : "") + letter.toLowerCase();
    typed.current = { text, at: now };
    const same = [...text].every((each) => each === text[0]);
    const start = (open ? active : current) + (same ? 1 : 0);
    const wanted = same ? text[0] : text;
    for (let step = 0; step <= last; step += 1) {
      const index = (start + step) % choices.length;
      if (choices[index].toLowerCase().startsWith(wanted)) return index;
    }
    return open ? active : current;
  };

  const keys = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key, altKey } = event;
    if (event.ctrlKey || event.metaKey) return;
    const from = open ? active : current;
    const moves: Record<string, number> = {
      ArrowDown: from + 1,
      ArrowUp: from - 1,
      PageDown: from + PAGE,
      PageUp: from - PAGE,
      Home: 0,
      End: last,
    };
    const typing = key === " " && performance.now() - typed.current.at < PAUSE;
    if (key === "Tab" || (key === "Escape" && !open)) {
      if (open) pick(active);
      return;
    }
    if (key === "Escape") setOpen(false);
    else if (key === "Enter" || (key === " " && !typing)) open ? pick(active) : show();
    else if (key === "ArrowUp" && altKey && open) pick(active);
    else if (key in moves) {
      const index = Math.min(last, Math.max(0, moves[key]));
      if (open) setActive(index);
      else show(/^(Home|End)$/.test(key) ? index : current);
    } else if (key.length === 1 && !altKey) {
      const index = find(key);
      if (open) setActive(index);
      else show(index);
    } else return;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <span className={styles.field}>
      <button
        ref={button}
        type="button"
        role="combobox"
        className={styles.select}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-activedescendant={open ? `${id}${active}` : undefined}
        aria-label={label}
        aria-describedby={described}
        onClick={() => {
          button.current?.focus();
          if (open) setOpen(false);
          else show();
        }}
        onKeyDown={keys}
        onKeyUp={(event) => event.key === " " && event.preventDefault()}
      >
        <span translate="no">{value}</span>
        <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      {open ? (
        <div
          ref={box}
          id={id}
          role="listbox"
          popover="manual"
          className={`${styles.popup} ${styles.list}`}
          aria-label={label}
          translate="no"
          onMouseDown={(event) => event.preventDefault()}
        >
          {choices.map((choice, index) => (
            <div
              key={choice}
              id={`${id}${index}`}
              role="option"
              aria-selected={index === current}
              data-active={index === active || undefined}
              onPointerMove={() => setActive(index)}
              onClick={() => pick(index)}
            >
              {choice}
            </div>
          ))}
        </div>
      ) : null}
    </span>
  );
}
