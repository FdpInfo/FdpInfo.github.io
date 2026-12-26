"use client";

import type { CSSProperties, ReactNode } from "react";
import { asset } from "@/lib/asset";
import styles from "./Player.module.css";

const SIDES = ["front", "back", "left", "right", "top", "bottom"] as const;

type Size = [width: number, height: number, depth: number];

function Box({
  size: [w, h, d],
  at: [x, y, z],
  part,
  children,
}: {
  size: Size;
  at: Size;
  part: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`${styles.box} ${styles[part]}`}
      style={{ "--w": w, "--h": h, "--d": d, "--x": x, "--y": y, "--z": z } as CSSProperties}
    >
      {SIDES.map((side) => (
        <i key={side} data-side={side} />
      ))}
      {children}
    </div>
  );
}

export function Player({ cape }: { cape: string }) {
  return (
    <div className={styles.player}>
      <Box part="head" size={[8, 8, 8]} at={[4, 0, 0]}>
        <span className={`${styles.hat} hat`}>
          {Array.from({ length: 8 }, (_, index) => (
            <i key={index} style={{ "--n": index } as CSSProperties} />
          ))}
        </span>
      </Box>
      <Box part="body" size={[8, 12, 4]} at={[4, 8, 0]} />
      <Box part="arm" size={[4, 12, 4]} at={[0, 8, 0]} />
      <Box part="arm" size={[4, 12, 4]} at={[12, 8, 0]} />
      <Box part="leg" size={[4, 12, 4]} at={[4, 20, 0]} />
      <Box part="leg" size={[4, 12, 4]} at={[8, 20, 0]} />
      <div className={styles.cape}>
        <i style={{ backgroundImage: `url(${asset(`/media/capes/${cape}.webp`)})` }} />
        <i style={{ backgroundImage: `url(${asset(`/media/capes/${cape}.webp`)})` }} />
      </div>
      <span className={styles.shadow} />
    </div>
  );
}
