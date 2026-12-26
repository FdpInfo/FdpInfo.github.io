"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import styles from "./RedirectToast.module.css";

const SECONDS = 3;
const SIGNS = [
  "pointerdown",
  "pointermove",
  "wheel",
  "keydown",
  "scroll",
  "touchstart",
] as const;

export function RedirectToast({
  target,
  skip,
}: {
  target: string;
  skip: readonly string[];
}) {
  const { toast } = useT("download");
  const [state, setState] = useState<"hidden" | "waiting" | "counting" | "stopped">("hidden");
  const [seconds, setSeconds] = useState(SECONDS);
  const timer = useRef(0);

  const stop = useCallback((next: "hidden" | "stopped") => {
    window.clearInterval(timer.current);
    setState(next);
  }, []);

  useEffect(() => {
    const skipped = () => skip.includes(window.location.hash);
    if (skipped()) return;
    setState("waiting");
    const quit = () => SIGNS.forEach((name) => window.removeEventListener(name, begin));
    const begin = () => {
      quit();
      setState("counting");
      let left = SECONDS;
      timer.current = window.setInterval(() => {
        left--;
        setSeconds(left);
        if (left > 0) return;
        window.clearInterval(timer.current);
        if (!skipped()) window.location.assign(target);
      }, 1000);
    };
    const leave = () => {
      if (!skipped()) return;
      quit();
      stop("hidden");
    };
    SIGNS.forEach((name) => window.addEventListener(name, begin, { passive: true }));
    window.addEventListener("hashchange", leave);
    return () => {
      quit();
      window.clearInterval(timer.current);
      window.removeEventListener("hashchange", leave);
    };
  }, [skip, stop, target]);

  if (state === "hidden") return null;
  const stopped = state === "stopped";
  return (
    <div className={styles.toast} data-state={state} role="status">
      <p>
        <strong>{stopped ? toast.stoppedTitle : toast.title}</strong>
        <span>{stopped ? toast.stoppedText : fill(toast.text, { seconds })}</span>
      </p>
      {stopped ? (
        <a href={target}>{toast.go}</a>
      ) : (
        <button type="button" onClick={() => stop("stopped")}>
          {toast.stop}
        </button>
      )}
    </div>
  );
}
