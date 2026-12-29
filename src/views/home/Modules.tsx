"use client";

import Link from "next/link";
import { Fragment, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Descriptions } from "@/lib/i18n/descriptions";
import { LIVE_NAMES, displayName, isActionName, moduleId } from "@/gui/live";
import { toggle, useGui } from "@/gui/store";
import { CATEGORIES, MODULES, modulesIn, type Category } from "@/lib/client-data";
import { useHref, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { useDescriptions } from "@/lib/i18n/useDescriptions";
import styles from "./Modules.module.css";

type Hint = { name: string; anchor: HTMLElement };

function Names({
  category, onPoint, hintId, activeName,
}: {
  category: Category;
  onPoint: (hint: Hint | null) => void;
  hintId: string;
  activeName?: string;
}) {
  const href = useHref();
  const on = useGui((state) => state.on);
  const names = useMemo(() => modulesIn(category), [category]);
  return names.map(({ name }) => {
    const events = {
      onPointerEnter: (event: React.PointerEvent<HTMLElement>) => {
        if (event.pointerType === "mouse") onPoint({ name, anchor: event.currentTarget });
      },
      onPointerLeave: () => onPoint(null),
      onFocus: (event: React.FocusEvent<HTMLElement>) => onPoint({ name, anchor: event.currentTarget }),
      onBlur: () => onPoint(null),
      onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
        if (event.key === "Escape") onPoint(null);
      },
      "aria-describedby": activeName === name ? hintId : undefined,
    };
    return (
      <Fragment key={name}>
        {" "}
        {LIVE_NAMES.has(name) ? (
          <button type="button" className={styles.live}
            aria-pressed={isActionName(name) ? undefined : on.has(name)}
            onClick={() => toggle(name)} {...events}>
            {displayName(name)}
          </button>
        ) : (
          <Link href={href(`/modules/#${moduleId(name)}`)} prefetch={false} {...events}>
            {displayName(name)}
          </Link>
        )}
      </Fragment>
    );
  });
}

function ModuleHint({ hint, about, id }: { hint: Hint; about: Descriptions; id: string }) {
  const popup = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ left: 0, top: 0, ready: false });
  useLayoutEffect(() => {
    const place = () => {
      const node = popup.current;
      if (!node || !hint.anchor.isConnected) return;
      const anchor = hint.anchor.getBoundingClientRect();
      const { width, height } = node.getBoundingClientRect();
      const left = Math.max(12, Math.min(anchor.left + anchor.width / 2 - width / 2, window.innerWidth - width - 12));
      const above = anchor.top - height - 10;
      const top = above >= 12 ? above : Math.min(anchor.bottom + 10, window.innerHeight - height - 12);
      setPosition({ left, top: Math.max(12, top), ready: true });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [hint, about]);
  return createPortal(
    <div ref={popup} id={id} role="tooltip" className={styles.tooltip}
      style={{ left: position.left, top: position.top, visibility: position.ready ? "visible" : "hidden" }}>
      <strong>{displayName(hint.name)}</strong>
      <div>{about[hint.name]}</div>
    </div>,
    document.body
  );
}

export function Modules() {
  const { modules } = useT("home");
  const { categories } = useT("common");
  const href = useHref();
  const about = useDescriptions();
  const [hint, setHint] = useState<Hint | null>(null);
  const hintId = useId();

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
        </div>
        <div className={styles.wall} translate="no">
          {CATEGORIES.map((category) => (
            <p key={category}>
              <strong>{categories[category]}</strong>
              <Names category={category} onPoint={setHint} hintId={hintId} activeName={hint?.name} />
            </p>
          ))}
        </div>
        <div className={styles.actions}>
          <Link className="btn" href={href("/modules/")}>
            {modules.all}
          </Link>
        </div>
      </div>
      {hint ? <ModuleHint hint={hint} about={about} id={hintId} /> : null}
    </section>
  );
}
