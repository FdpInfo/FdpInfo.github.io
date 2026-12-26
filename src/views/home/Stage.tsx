"use client";

import { useEffect, useRef, useState } from "react";
import { Fireflies } from "@/components/Fireflies";
import { Sky } from "@/components/Sky";
import { useClip } from "@/components/useClip";
import { asset } from "@/lib/asset";
import { useAmbience, type Layer } from "./ambience";
import { Rain } from "./Rain";
import styles from "./Stage.module.css";

function Clip({ name, on, sky }: { name: string; on: boolean; sky?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const { events } = useClip(ref, name, on);
  return (
    <div className={styles.layer} data-on={on || undefined}>
      <video
        ref={ref}
        src={asset(`/media/${name}.mp4`)}
        poster={asset(`/media/${name}.webp`)}
        width={1600}
        height={728}
        preload="none"
        muted
        loop
        playsInline
        tabIndex={-1}
        {...events}
      />
      {sky ? <Sky media={ref} /> : null}
    </div>
  );
}

export function Stage() {
  const { layer, dark, weather, tint } = useAmbience();
  const [kept, setKept] = useState<readonly Layer[]>(["sky"]);
  const wet = weather === "Rain" || weather === "Thunder";
  const has = (name: Layer) => layer === name || kept.includes(name);

  useEffect(() => {
    setKept((now) => (now.includes(layer) ? now : [...now, layer]));
  }, [layer]);

  return (
    <div className={styles.stage} aria-hidden="true" data-plain="">
      <Clip name="sky" on={layer === "sky"} sky />
      {has("sunset") ? <Clip name="sky-sunset" on={layer === "sunset"} /> : null}
      {has("day") ? (
        <div className={styles.layer} data-on={layer === "day" || undefined}>
          <img
            className={styles.day}
            src={asset("/media/sky-day.webp")}
            width={1600}
            height={728}
            alt=""
          />
        </div>
      ) : null}
      <span className={styles.night} style={{ opacity: Math.min(0.8, dark + (wet ? 0.24 : 0)) }} />
      {tint ? <span className={styles.tint} style={{ background: tint }} /> : null}
      {wet ? <Rain thunder={weather === "Thunder"} /> : null}
      <Fireflies />
    </div>
  );
}
