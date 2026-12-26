"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { Explanation } from "@/gui/ClickGui";
import { LIVE_NAMES, displayName, isActionName, moduleId } from "@/gui/live";
import { toggle, useGui } from "@/gui/store";
import { CATEGORIES, MODULES, modulesIn, type Category } from "@/lib/client-data";
import { useHref, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { useDescriptions } from "@/lib/i18n/useDescriptions";
import styles from "./Modules.module.css";

function Names({ category, onPoint }: { category: Category; onPoint: (name: string) => void }) {
  const href = useHref();
  const on = useGui((state) => state.on);
  const names = useMemo(() => modulesIn(category), [category]);
  return names.map(({ name }) => (
    <Fragment key={name}>
      {" "}
      {LIVE_NAMES.has(name) ? (
        <button
          type="button"
          className={styles.live}
          aria-pressed={isActionName(name) ? undefined : on.has(name)}
          onClick={() => toggle(name)}
          onPointerEnter={() => onPoint(name)}
          onFocus={() => onPoint(name)}
        >
          {displayName(name)}
        </button>
      ) : (
        <Link
          href={href(`/modules/#${moduleId(name)}`)}
          prefetch={false}
          tabIndex={-1}
          onPointerEnter={() => onPoint(name)}
          onFocus={() => onPoint(name)}
        >
          {displayName(name)}
        </Link>
      )}
    </Fragment>
  ));
}

export function Modules() {
  const { modules } = useT("home");
  const { categories } = useT("common");
  const href = useHref();
  const about = useDescriptions();
  const [pointed, setPointed] = useState("KillAura");

  return (
    <section id="modules" className={`section raised ${styles.modules}`}>
      <div className="wrap">
        <div className={styles.head}>
          <div>
            <h2 className="title">{fill(modules.title, { count: MODULES.length })}</h2>
            <p className="lead">
              <span className="if-mouse">{modules.lead}</span>
              <span className="if-touch">{modules.leadTouch}</span>
            </p>
          </div>
          <Link className="btn" href={href("/modules/")}>
            {modules.all}
          </Link>
        </div>
        <div className={styles.wall} translate="no">
          {CATEGORIES.map((category) => (
            <p key={category}>
              <strong>{categories[category]}</strong>
              <Names category={category} onPoint={setPointed} />
            </p>
          ))}
        </div>
      </div>
      <div className={styles.about}>
        <div className="wrap">
          <p>
            <strong>{displayName(pointed)}</strong>
            <span>
              <Explanation name={pointed} about={about} total={MODULES.length} />
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
