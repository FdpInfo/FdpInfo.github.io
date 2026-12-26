"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n/client";
import { CheckIcon, CopyIcon } from "./icons";
import styles from "./Build.module.css";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const { build } = useT("common");
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }
    setState(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };

  const shown = { idle: build.copy, copied: build.copied, failed: build.copyFailed }[state];
  return (
    <button type="button" className={styles.copy} aria-label={label} onClick={copy}>
      {state === "copied" ? <CheckIcon size={17} /> : <CopyIcon size={17} />}
      <span aria-hidden="true">{shown}</span>
      <span className="sr" role="status">
        {state === "idle" ? "" : shown}
      </span>
    </button>
  );
}
