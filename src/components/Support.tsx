"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { notify } from "@/gui/store";
import { asset } from "@/lib/asset";
import { useHref, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { OWNER } from "@/lib/links";
import { PRODUCTS, type ProductKey } from "@/lib/products";
import { CheckIcon, GitHubIcon } from "./icons";
import { PixelIcon } from "./PixelIcon";
import { StarLink } from "./StarLink";
import styles from "./Support.module.css";

const KEY = "fdp-help";
const QUESTS = ["star", "follow", "idea", "bug", "code"] as const;

type Quest = (typeof QUESTS)[number];

function read(): string[] {
  try {
    return (window.localStorage.getItem(KEY) ?? "").split(" ").filter(Boolean);
  } catch {
    return [];
  }
}

export function Support({ product, stars }: { product: ProductKey; stars?: number }) {
  const { support } = useT("common");
  const href = useHref();
  const { name, repo, idea, bug, guide } = PRODUCTS[product];
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());
  const links: Record<Quest, string> = { star: repo, follow: OWNER, idea, bug, code: guide };
  const idOf = (quest: Quest) => (quest === "follow" ? quest : `${product}.${quest}`);
  const count = QUESTS.filter((quest) => done.has(idOf(quest))).length;

  useEffect(() => setDone(new Set(read())), []);

  const finish = (quest: Quest) => {
    if (done.has(idOf(quest))) return;
    const next = new Set([...read(), idOf(quest)]);
    setDone(next);
    try {
      window.localStorage.setItem(KEY, [...next].join(" "));
    } catch {}
    notify("help", support.quests[quest].title);
  };

  return (
    <section id="support" className={`section ${styles.support}`}>
      <div className="wrap">
        <GitHubIcon className={styles.mark} />
        <div className={styles.head}>
          <div>
            <h2 className="title title--mid">{fill(support.title, { name })}</h2>
            <p>{support.text}</p>
          </div>
          <StarLink product={product} stars={stars} onClick={() => finish("star")} />
        </div>
        <ul className={styles.quests} role="list">
          {QUESTS.map((quest) => (
            <li key={quest} data-done={done.has(idOf(quest)) || undefined}>
              <a href={links[quest]} target="_blank" rel="noopener" onClick={() => finish(quest)}>
                <span className={styles.frame} aria-hidden="true">
                  {quest === "follow" ? (
                    <img src={asset("/media/team/opZywl.webp")} width={56} height={56} alt="" loading="lazy" />
                  ) : (
                    <PixelIcon name={quest} />
                  )}
                  <CheckIcon size={22} className={styles.check} />
                </span>
                <strong>{support.quests[quest].title}</strong>
                <span className="sr"> ({support.tab})</span>
              </a>
              <p>
                {support.quests[quest].text}{" "}
                {quest === "bug" && product === "fdp" ? (
                  <Link href={href("/changelogs/#issues")}>{support.known}</Link>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
        <p
          className={styles.level}
          style={{ "--part": `${(count / QUESTS.length) * 100}%` } as CSSProperties}
        >
          <strong aria-hidden="true">
            {count}/{QUESTS.length}
          </strong>
          <span className="sr">{fill(support.count, { done: count, total: QUESTS.length })}</span>
          <i aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
