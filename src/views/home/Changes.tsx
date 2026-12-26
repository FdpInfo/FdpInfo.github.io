"use client";

import Link from "next/link";
import { anchor } from "@/lib/anchors";
import type { ChangeType } from "@/lib/changelog";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { fill, number } from "@/lib/i18n/format";
import styles from "./Changes.module.css";

export type Teaser = {
  version: string;
  count: number;
  total: number;
  groups: { title: string; count: number; first: string; type: ChangeType }[];
};

export function Changes({ teaser }: { teaser: Teaser }) {
  const { changes } = useT("home");
  const { locale } = useLocale();
  const href = useHref();
  return (
    <section id="changes" className="section">
      <div className={`wrap ${styles.changes}`}>
        <div className={styles.head}>
          <h2 className="title">{fill(changes.title, { version: teaser.version })}</h2>
          <p className="lead">
            {fill(changes.lead, {
              count: number(teaser.count, locale),
              total: number(teaser.total, locale),
            })}
          </p>
          <div className="actions">
            <Link className="btn" href={href(`/changelogs/#${anchor(teaser.version)}`)}>
              {changes.all}
            </Link>
            <Link className="btn btn--plain" href={href("/download/")}>
              {changes.get}
            </Link>
          </div>
        </div>
        <ul className={styles.list} role="list" lang="en">
          {teaser.groups.map(({ title, count, first }) => (
            <li key={title}>
              <h3>
                <Link href={href(`/changelogs/#${anchor(teaser.version, title)}`)}>
                  {title} <span>{count}</span>
                </Link>
              </h3>
              <p>{first}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
