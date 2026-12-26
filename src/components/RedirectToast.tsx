"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useGui } from "@/gui/store";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import styles from "./RedirectToast.module.css";

const SECONDS = 8;
const SIGNS = [
  "pointerdown",
  "pointermove",
  "wheel",
  "touchstart",
] as const;

type State = "hidden" | "waiting" | "counting" | "stopped";

export function RedirectToast({
  target,
  skip,
}: {
  target: string;
  skip: readonly string[];
}) {
  const { toast } = useT("download");
  const busy = useGui((state) => state.dialog !== null);
  const [state, setState] = useState<State>("hidden");
  const [seconds, setSeconds] = useState(SECONDS);

  useEffect(() => {
    const skipped = () => skip.includes(window.location.hash);
    if (!skipped()) setState("waiting");
    const leave = () => skipped() && setState("hidden");
    const back = (event: PageTransitionEvent) => event.persisted && setState("stopped");
    window.addEventListener("hashchange", leave);
    window.addEventListener("pageshow", back);
    return () => {
      window.removeEventListener("hashchange", leave);
      window.removeEventListener("pageshow", back);
    };
  }, [skip]);

  useEffect(() => {
    if (state !== "waiting") return;
    const begin = () => setState("counting");
    SIGNS.forEach((name) => window.addEventListener(name, begin, { passive: true }));
    return () => SIGNS.forEach((name) => window.removeEventListener(name, begin));
  }, [state]);

  useEffect(() => {
    if (state !== "waiting" && state !== "counting") return;
    const chosen = (event: MouseEvent) => {
      if ((event.target as Element).closest("a[href], button, label, summary")) setState("stopped");
    };
    const stop = () => setState("stopped");
    document.addEventListener("click", chosen, true);
    window.addEventListener("keydown", stop);
    window.addEventListener("dragover", stop);
    return () => {
      document.removeEventListener("click", chosen, true);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("dragover", stop);
    };
  }, [state]);

  useEffect(() => {
    if (busy) setState((now) => (now === "hidden" ? now : "stopped"));
  }, [busy]);

  useEffect(() => {
    if (state !== "counting") return;
    const end = Date.now() + SECONDS * 1000;
    const timer = window.setInterval(() => {
      const left = Math.ceil((end - Date.now()) / 1000);
      setSeconds(Math.max(left, 0));
      if (left > 0) return;
      window.clearInterval(timer);
      window.location.assign(target);
    }, 250);
    return () => window.clearInterval(timer);
  }, [state, target]);

  if (state === "hidden") return null;
  const stopped = state === "stopped";
  return (
    <div
      className={styles.toast}
      data-state={state}
      role="status"
      style={{ "--time": `${SECONDS}s` } as CSSProperties}
    >
      <p>
        <strong>{stopped ? toast.stoppedTitle : toast.title}</strong>
        <span aria-hidden={stopped ? undefined : true}>
          {stopped ? toast.stoppedText : fill(toast.text, { seconds })}
        </span>
      </p>
      {stopped ? (
        <a href={target}>{toast.go}</a>
      ) : (
        <button type="button" onClick={() => setState("stopped")}>
          {toast.stop}
        </button>
      )}
    </div>
  );
}
