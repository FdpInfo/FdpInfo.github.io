"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const EDGE = 8;
const GAP = 4;
const LEAST = 130;

function hidden(button: HTMLElement, box: HTMLElement): boolean {
  const { left, top, width, height } = button.getBoundingClientRect();
  const seen = document.elementFromPoint(left + width / 2, top + height / 2);
  return !(button.contains(seen) || box.contains(seen));
}

function place(button: HTMLElement, box: HTMLElement) {
  const { style } = box;
  const { clientWidth: width, clientHeight: height } = document.documentElement;
  const at = button.getBoundingClientRect();

  style.left = "0";
  style.top = "0";
  style.maxHeight = "";
  style.maxWidth = "";
  const zero = box.getBoundingClientRect();
  style.left = "100px";
  const unit = (box.getBoundingClientRect().left - zero.left) / 100 || 1;
  style.minWidth = `${at.width / unit}px`;
  const wide = width - 2 * EDGE;
  if (box.getBoundingClientRect().width > wide) style.maxWidth = `${wide / unit}px`;

  const size = box.getBoundingClientRect();
  const below = height - at.bottom - GAP - EDGE;
  const above = at.top - GAP - EDGE;
  const up = size.height > below && above > below;
  const whole = box.role === "dialog";
  const room = whole ? height - 2 * EDGE : Math.max(LEAST, up ? above : below);
  const tall = Math.min(size.height, room);
  const left = Math.max(EDGE, Math.min(at.left, width - size.width - EDGE));
  const near = up ? at.top - GAP - tall : at.bottom + GAP;
  const top = Math.max(EDGE, Math.min(near, height - tall - EDGE));

  style.maxHeight = size.height > room ? `${room / unit}px` : "";
  style.left = `${(left - zero.left) / unit}px`;
  style.top = `${(top - zero.top) / unit}px`;
  box.dataset.side = up ? "up" : "down";
}

export function usePopup<Box extends HTMLElement>() {
  const button = useRef<HTMLButtonElement>(null);
  const box = useRef<Box>(null);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    if (!open || !button.current || !box.current) return;
    box.current.showPopover?.();
    place(button.current, box.current);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const outside = ({ target }: Event) =>
      !(target instanceof Node) ||
      !(button.current?.contains(target) || box.current?.contains(target));
    const leave = (event: Event) => outside(event) && setOpen(false);
    const follow = (event: Event) => {
      if (!outside(event) || !button.current || !box.current) return;
      const typing = event.type === "resize" && box.current.contains(document.activeElement);
      if (!typing && hidden(button.current, box.current)) setOpen(false);
      else place(button.current, box.current);
    };
    document.addEventListener("pointerdown", leave, true);
    document.addEventListener("focusin", leave, true);
    window.addEventListener("scroll", follow, true);
    window.addEventListener("resize", follow);
    return () => {
      document.removeEventListener("pointerdown", leave, true);
      document.removeEventListener("focusin", leave, true);
      window.removeEventListener("scroll", follow, true);
      window.removeEventListener("resize", follow);
    };
  }, [open]);

  return { button, box, open, setOpen };
}
