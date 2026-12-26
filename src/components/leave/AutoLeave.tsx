"use client";

import { useEffect } from "react";
import { filesHere, leave, stopLeaving, turnPage } from "@/gui/store";
import type { ProductKey } from "@/lib/products";

const SIGNS = ["pointerdown", "pointermove", "wheel", "touchstart"] as const;

let landed = false;

function cameBack(): boolean {
  if (landed) return false;
  landed = true;
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return (
    entry?.type === "back_forward" &&
    new URL(entry.name).pathname === window.location.pathname
  );
}

export const atDownload = (hash: string) => hash === "#download";

export function AutoLeave({ product, on }: { product: ProductKey; on: (hash: string) => boolean }) {
  useEffect(() => {
    const rest = () => SIGNS.forEach((name) => window.removeEventListener(name, start));
    const start = () => {
      rest();
      leave(product, true);
    };
    const stop = () => {
      rest();
      stopLeaving();
    };

    const click = (event: MouseEvent) => {
      const target = event.target as Element;
      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (target.closest("#check")) return stop();
      if (!link || target.closest("[data-leave]")) return;
      const { origin, pathname } = window.location;
      const here = link.origin === origin && link.pathname === pathname;
      if (here ? on(link.hash) : link.rel === "nofollow") start();
      else stop();
    };
    const key = ({ key: name }: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (name === "Escape" || (name === "Tab" && !filesHere())) stop();
    };

    turnPage();
    if (!cameBack() && on(window.location.hash)) {
      if (navigator.userActivation?.hasBeenActive) start();
      else SIGNS.forEach((name) => window.addEventListener(name, start, { passive: true }));
    }
    document.addEventListener("click", click);
    window.addEventListener("keydown", key);
    window.addEventListener("dragover", stop);
    return () => {
      rest();
      turnPage();
      document.removeEventListener("click", click);
      window.removeEventListener("keydown", key);
      window.removeEventListener("dragover", stop);
    };
  }, [product, on]);

  return null;
}
