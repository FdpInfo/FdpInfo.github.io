"use client";

import { useRef, useState } from "react";
import { PlayIcon } from "@/components/icons";
import { asset } from "@/lib/asset";
import { useT } from "@/lib/i18n/client";
import { Bar } from "./player/Bar";
import styles from "./Showcase.module.css";

export function Showcase() {
  const { video: text } = useT("home");
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"ready" | "started" | "failed">("ready");
  const started = state === "started";
  const lead = state === "failed" ? text.failed : text.lead;

  const start = () => {
    const clip = video.current;
    if (!clip) return;
    if (clip.error) clip.load();
    clip.volume = 0.5;
    setState("started");
    clip.play().catch(() => {});
  };

  return (
    <section id="video" className={styles.showcase}>
      <div ref={frame} className={styles.frame} data-started={started || undefined}>
        <video
          ref={video}
          src={asset("/media/skywars.mp4")}
          poster={asset("/media/skywars.webp")}
          width={1600}
          height={900}
          preload="none"
          playsInline
          tabIndex={-1}
          aria-label={text.label}
          onError={() => setState("failed")}
        />
        {started ? (
          <Bar video={video} frame={frame} />
        ) : (
          <button type="button" className={styles.cover} onClick={start} aria-label={`${text.play}: ${text.title}. ${lead}`}>
            <span className={styles.play}>
              <PlayIcon size={64} />
            </span>
            <span className={`wrap ${styles.text}`}>
              <strong className="title">{text.title}</strong>
              <span role={state === "failed" ? "alert" : undefined}>{lead}</span>
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
