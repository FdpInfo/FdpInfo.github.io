"use client";

import Link from "next/link";
import { Scene } from "@/components/Scene";
import { SnakeGame } from "@/gui/SnakeGame";
import { openDialog } from "@/gui/store";
import { MODULES } from "@/lib/client-data";
import { useHref, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import styles from "./NotFound.module.css";

export function NotFound() {
  const text = useT("notFound");
  const href = useHref();
  return (
    <Scene name="void" className={styles.lost}>
      <div>
        <h1 className="title">{text.title}</h1>
        <p className="lead">{text.lead}</p>
        <div className="actions">
          <Link className="btn" href={href("/")}>
            {text.home}
          </Link>
          <button type="button" className="btn btn--plain" onClick={() => openDialog("search")}>
            {text.search}
          </button>
        </div>
        <p className={styles.play}>{fill(text.play, { count: MODULES.length })}</p>
      </div>
      <SnakeGame />
    </Scene>
  );
}
