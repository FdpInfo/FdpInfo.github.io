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
    let around: HTMLElement | null = null;

    const hide = () => {
      window.clearTimeout(timer);
      owner = null;
      if (tip.matches(":popover-open")) tip.hidePopover();
    };
    const show = () => {
      const at = around?.isConnected ? around.getBoundingClientRect() : null;
      if (!at?.width || !owner?.dataset.tip) return hide();
      tip.textContent = owner.dataset.tip;
      tip.style.translate = "0 0";
      tip.showPopover();
      const { width, height } = tip.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      const left = Math.min(at.left + at.width / 2 - width / 2, clientWidth - width - EDGE);
      const [over, under] = [at.top - GAP - height, at.bottom + GAP];
      const above = around === owner ? under + height + EDGE > clientHeight : over >= EDGE;
      tip.style.translate = `${Math.max(EDGE, left)}px ${above ? over : under}px`;
    };
    const point = ({ target, pointerType }: PointerEvent) => {
      const next =
        pointerType === "mouse" && target instanceof Element
          ? target.closest<HTMLElement>("[data-tip]")
          : null;
      if (next === owner) return;
      hide();
      owner = next;
      around = next;
      if (next) timer = window.setTimeout(show, WAIT);
    };
    const focus = ({ target }: FocusEvent) => {
      hide();
      if (!(target instanceof HTMLElement) || !target.matches(":focus-visible")) return;
      around = target.dataset.tip ? target : target.closest<HTMLElement>("[data-tips]");
      owner = target.dataset.tip ? target : (around?.querySelector<HTMLElement>("[data-tip]") ?? null);
      if (owner) timer = window.setTimeout(show, WAIT);
    };

    document.addEventListener("pointerover", point);
    document.addEventListener("focusin", focus);
    document.addEventListener("pointerdown", hide, true);
    document.addEventListener("keydown", hide, true);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      hide();
      document.removeEventListener("pointerover", point);
      document.removeEventListener("focusin", focus);
      document.removeEventListener("pointerdown", hide, true);
      document.removeEventListener("keydown", hide, true);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return <div ref={box} className={styles.tip} popover="manual" aria-hidden="true" />;
}
