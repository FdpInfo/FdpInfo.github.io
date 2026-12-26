"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { stayHere, useGui } from "@/gui/store";
import { asset } from "@/lib/asset";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { PRODUCTS, type ProductKey } from "@/lib/products";
import { Modal } from "../Modal";
import styles from "./Leave.module.css";
import { Portal } from "./Portal";

const SECONDS = 5;
const STEP_MS = 50;

function useCountdown(held: boolean, onEnd: () => void): number {
  const [left, setLeft] = useState(SECONDS);
  const clock = useRef(SECONDS);
  useEffect(() => {
    if (held) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      if (!document.hidden) clock.current = Math.max(0, clock.current - (now - last) / 1000);
      last = now;
      setLeft(clock.current);
      if (clock.current > 0) return;
      window.clearInterval(timer);
      onEnd();
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [held, onEnd]);
  return left;
}

function Trip({ product, corner }: { product: ProductKey; corner: boolean }) {
  const { leave: text } = useT("common");
  const { name, icon, official } = PRODUCTS[product];
  const held = useGui((state) => corner && state.dialog !== null);
  const left = useCountdown(
    held,
    useCallback(() => window.location.assign(official), [official])
  );
  const part = 1 - left / SECONDS;

  return (
    <div
      className={styles.trip}
      style={{ "--part": part, "--pull": Math.max(0, 1 - left) } as CSSProperties}
      data-leave=""
    >
      {corner ? null : (
        <div className={styles.sky} aria-hidden="true">
          <Portal />
        </div>
      )}
      <div className={corner ? styles.corner : styles.window}>
        <div className={styles.portal} aria-hidden="true">
          <Portal framed />
          <img src={asset(icon)} width={64} height={64} alt="" />
        </div>
        <div className={styles.text}>
          <p className={styles.site} translate="no">
            lucas-lima.xyz
          </p>
          <p>{fill(text.text, { name })}</p>
          <p className="sr">{fill(text.time, { seconds: SECONDS })}</p>
        </div>
        <div className={styles.charge} aria-hidden="true">
          <b>{Math.ceil(left)}</b>
          <i />
        </div>
        <div className={styles.choice}>
          <a className="btn" href={official} data-focus="">
            {text.go}
          </a>
          <button type="button" className="btn btn--plain" onClick={stayHere}>
            {text.stay}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Leave() {
  const { leave: text } = useT("common");
  const leaving = useGui((state) => state.leaving);

  useEffect(() => {
    const back = (event: PageTransitionEvent) => event.persisted && stayHere();
    window.addEventListener("pageshow", back);
    return () => window.removeEventListener("pageshow", back);
  }, []);

  const trip = leaving ? <Trip key={leaving.id} {...leaving} /> : null;
  return (
    <>
      <Modal name="leave" label={text.label} className={styles.screen}>
        {leaving?.corner ? null : trip}
      </Modal>
      {leaving?.corner ? (
        <aside className={styles.dock} role="status" aria-label={text.label}>
          {trip}
        </aside>
      ) : null}
    </>
  );
}
