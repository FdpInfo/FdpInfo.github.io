"use client";

import { useLocale, useT } from "@/lib/i18n/client";
import { number } from "@/lib/i18n/format";
import type { Stats } from "@/lib/stats";
import styles from "./Statement.module.css";

export function Statement({ stats }: { stats: Stats }) {
  const { numbers } = useT("home");
  const { locale } = useLocale();
  const values: Record<string, number> = {
    downloads: stats.downloads,
    stars: stats.stars,
    commits: stats.commits,
    people: stats.contributors,
  };
  return (
    <section className={`wrap ${styles.statement}`}>
      <p>
        {numbers.split(/(\{\w+\})/).map((part) => {
          const value = values[part.slice(1, -1)];
          return value && part.startsWith("{") ? (
            <strong key={part}>{number(value, locale)}</strong>
          ) : (
            part
          );
        })}
      </p>
    </section>
  );
}
