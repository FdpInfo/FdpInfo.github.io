"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { depart, stayHere, stopLeaving, useGui, type Leaving } from "@/gui/store";
import { directFiles } from "@/lib/direct";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { PRODUCTS } from "@/lib/products";
import { Modal } from "../Modal";
import { Here } from "./Here";
import styles from "./Leave.module.css";
import { Window } from "./Window";

const SECONDS = 4;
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

function stayIfElsewhere({ button, ctrlKey, metaKey, shiftKey }: MouseEvent) {
  if (button === 1 || ctrlKey || metaKey || shiftKey) window.setTimeout(stopLeaving);
}

function Trip({ product, corner }: Leaving) {
  const { leave: text } = useT("common");
  const { name, official } = PRODUCTS[product];
  const held = useGui((state) => corner && state.dialog !== null);
  const left = useCountdown(
    held,
    useCallback(() => depart(official), [official])
  );

  useEffect(() => void directFiles(product), [product]);

  return (
    <Window
      product={product}
      corner={corner}
      part={1 - left / SECONDS}
      pull={Math.max(0, 1 - left)}
    >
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
        <a
          className="btn"
          href={official}
          data-focus=""
          onClick={stayIfElsewhere}
          onAuxClick={stayIfElsewhere}
        >
          {text.go}
        </a>
        <button type="button" className="btn btn--plain" onClick={stayHere}>
          {text.stay}
        </button>
      </div>
    </Window>
  );
}

export function Leave() {
  const { leave: text } = useT("common");
  const leaving = useGui((state) => state.leaving);
  const here = useGui((state) => state.here);
  const label = here ? text.here : text.label;

  useEffect(() => {
    const back = (event: PageTransitionEvent) => event.persisted && stopLeaving();
    window.addEventListener("pageshow", back);
    return () => window.removeEventListener("pageshow", back);
  }, []);

  const View = here ? Here : Trip;
  const view = leaving ? <View key={leaving.id} {...leaving} /> : null;
  return (
    <>
      <Modal name="leave" label={label} className={styles.screen}>
        {leaving?.corner ? null : view}
      </Modal>
      {leaving?.corner ? (
        <aside className={styles.dock} role="status" aria-label={label}>
          {view}
        </aside>
      ) : null}
    </>
  );
}
