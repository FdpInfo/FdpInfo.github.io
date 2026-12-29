"use client";

import { RemixIcon } from "@/components/RemixIcon";
import { useLocale, useT } from "@/lib/i18n/client";
import { number } from "@/lib/i18n/format";
import type { Stats } from "@/lib/stats";
import styles from "./Statement.module.css";

const METRICS = [
  { key: "downloads", icon: "download-2" },
  { key: "stars", icon: "star" },
  { key: "commits", icon: "git-commit" },
  { key: "contributors", icon: "team" },
] as const;

export function Statement({ stats }: { stats: Stats }) {
  const { stats: labels } = useT("home");
  const { locale } = useLocale();
  return (
    <section id="project-stats" className={`wrap ${styles.statement}`} aria-label={labels.title}>
      <ul className={styles.cards}>
        {METRICS.map(({ key, icon }) => (
          <li key={key} className={styles.card}>
            <span className={styles.icon}><RemixIcon name={icon} /></span>
            <div className={styles.metric}>
              <span className={styles.label}>{labels[key]}</span>
              <strong>{number(stats[key], locale)}</strong>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
