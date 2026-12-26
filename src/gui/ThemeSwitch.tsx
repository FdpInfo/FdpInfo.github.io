"use client";

import type { CSSProperties } from "react";
import { PauseIcon, PlayIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/client";
import { stay } from "@/lib/theme";
import { switchAuto, useChanging, useGui } from "./store";
import styles from "./ThemeSwitch.module.css";

export function ThemeSwitch({ name, className }: { name?: boolean; className?: string }) {
  const { colors } = useT("common");
  const theme = useGui((state) => state.theme);
  const changing = useChanging();
  const label = changing ? colors.stop : colors.start;
  return (
    <button
      type="button"
      className={`${styles.button} ${className ?? ""}`}
      aria-label={name ? `${theme}. ${label}` : label}
      data-tip={label}
      onClick={switchAuto}
    >
      <span className={styles.swatch}>
        {changing ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
      </span>
      {name ? (
        <span className={styles.name} translate="no">
          {theme}
        </span>
      ) : null}
      {name && changing ? (
        <i key={theme} style={{ "--stay": `${stay(theme)}ms` } as CSSProperties} />
      ) : null}
    </button>
  );
}
