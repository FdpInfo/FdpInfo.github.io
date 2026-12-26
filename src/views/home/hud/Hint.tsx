"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { Rect } from "./geometry";
import styles from "./Stage.module.css";

const AWAY = { x: 46, y: 22 };
const TIMES = { duration: 3800, delay: 500, iterations: 3 };
const SOFT = "cubic-bezier(0.45, 0, 0.2, 1)";

const REST = "0px 0px";
const FAR = `${AWAY.x}px ${AWAY.y}px`;

const PIECE: Keyframe[] = [
  { translate: REST, offset: 0 },
  { translate: REST, offset: 0.24, easing: SOFT },
  { translate: FAR, offset: 0.5 },
  { translate: FAR, offset: 0.56, easing: SOFT },
  { translate: REST, offset: 0.82 },
  { translate: REST, offset: 1 },
];

const MARK: Keyframe[] = [
  { translate: REST, opacity: 0, offset: 0 },
  { translate: REST, opacity: 0, offset: 0.19 },
  { translate: REST, opacity: 1, offset: 0.22 },
  { translate: REST, opacity: 1, offset: 0.24, easing: SOFT },
  { translate: FAR, opacity: 1, offset: 0.5 },
  { translate: FAR, opacity: 1, offset: 0.56, easing: SOFT },
  { translate: REST, opacity: 1, offset: 0.82 },
  { translate: REST, opacity: 0, offset: 0.86 },
  { translate: REST, opacity: 0, offset: 1 },
];

const HAND: Keyframe[] = [
  { translate: "70px 62px", scale: 1, opacity: 0, offset: 0, easing: SOFT },
  { translate: "50px 45px", scale: 1, opacity: 1, offset: 0.06, easing: SOFT },
  { translate: REST, scale: 1, opacity: 1, offset: 0.18 },
  { translate: REST, scale: 0.86, opacity: 1, offset: 0.22 },
  { translate: REST, scale: 0.86, opacity: 1, offset: 0.24, easing: SOFT },
  { translate: FAR, scale: 0.86, opacity: 1, offset: 0.5 },
  { translate: FAR, scale: 0.86, opacity: 1, offset: 0.56, easing: SOFT },
  { translate: REST, scale: 0.86, opacity: 1, offset: 0.82 },
  { translate: REST, scale: 1, opacity: 1, offset: 0.86, easing: SOFT },
  { translate: "18px 24px", scale: 1, opacity: 0, offset: 0.96 },
  { translate: "18px 24px", scale: 1, opacity: 0, offset: 1 },
];

export function Hint({ id, rect, stage }: { id: string; rect: Rect; stage: RefObject<HTMLElement | null> }) {
  const mark = useRef<HTMLElement>(null);
  const hand = useRef<HTMLElement>(null);

  useEffect(() => {
    const piece = stage.current?.querySelector(`[data-element="${id}"]`);
    const shows = [
      piece?.animate(PIECE, TIMES),
      mark.current?.animate(MARK, TIMES),
      hand.current?.animate(HAND, TIMES),
    ];
    return () => shows.forEach((show) => show?.cancel());
  }, [id, stage]);

  const { left, top, right, bottom } = rect;
  return (
    <div className={styles.hint} aria-hidden="true">
      <i ref={mark} className={styles.mark} style={{ left, top, width: right - left, height: bottom - top }} />
      <i
        ref={hand}
        className={styles.hand}
        style={{ left: left + (right - left) * 0.42, top: top + (bottom - top) * 0.5 }}
      >
        <svg viewBox="0 0 20 26" width="20" height="26">
          <path d="M2 2v18.2l4.7-4.3 3 7.3 4-1.7-3-7.1H17z" />
        </svg>
      </i>
    </div>
  );
}
