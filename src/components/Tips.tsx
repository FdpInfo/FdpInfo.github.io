"use client";

import { useEffect, useRef } from "react";
import styles from "./Tips.module.css";

const WAIT = 320;
const EDGE = 8;
const GAP = 7;

export function Tips() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tip = box.current;
    if (!tip?.showPopover) return;
    let timer = 0;
    let owner: HTMLElement | null = null;

    const hide = () => {
      window.clearTimeout(timer);
      owner = null;
      if (tip.matches(":popover-open")) tip.hidePopover();
    };
    const show = () => {
      const at = owner?.isConnected ? owner.getBoundingClientRect() : null;
      if (!at?.width || !owner?.dataset.tip) return hide();
      tip.textContent = owner.dataset.tip;
      tip.style.translate = "0 0";
      tip.showPopover();
      const { width, height } = tip.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      const left = Math.min(at.left + at.width / 2 - width / 2, clientWidth - width - EDGE);
      const below = at.bottom + GAP + height + EDGE <= clientHeight;
      tip.style.translate = `${Math.max(EDGE, left)}px ${below ? at.bottom + GAP : at.top - GAP - height}px`;
    };
    const point = ({ target, pointerType }: PointerEvent) => {
      const next =
        pointerType === "mouse" && target instanceof Element
          ? target.closest<HTMLElement>("[data-tip]")
          : null;
      if (next === owner) return;
      hide();
      owner = next;
      if (next) timer = window.setTimeout(show, WAIT);
    };
    const focus = ({ target }: FocusEvent) => {
      hide();
      if (!(target instanceof HTMLElement) || !target.dataset.tip) return;
      if (!target.matches(":focus-visible")) return;
      owner = target;
      timer = window.setTimeout(show, WAIT);
    };

    document.addEventListener("pointerover", point);
    document.addEventListener("focusin", focus);
    document.addEventListener("pointerdown", hide, true);
    document.addEventListener("keydown", hide, true);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      document.removeEventListener("pointerover", point);
      document.removeEventListener("focusin", focus);
      document.removeEventListener("pointerdown", hide, true);
      document.removeEventListener("keydown", hide, true);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return <div ref={box} className={styles.tip} popover="manual" aria-hidden="true" />;
}
