"use client";

import { useRef, useState } from "react";
import { PlayIcon } from "@/components/icons";
import { asset } from "@/lib/asset";
import { useT } from "@/lib/i18n/client";
import styles from "./Showcase.module.css";

export function Showcase() {
  const { video: text } = useT("home");
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    const video = ref.current;
    if (!video) return;
    video.volume = 0.5;
    setStarted(true);
    video.focus();
    video.play().catch(() => {});
  };

  return (
    <section id="video" className={styles.showcase}>
      <div className={styles.frame}>
        <video
          ref={ref}
          src={asset("/media/skywars.mp4")}
          poster={asset("/media/skywars.webp")}
          width={1600}
          height={900}
          preload="none"
          playsInline
          controls={started}
          tabIndex={started ? 0 : -1}
          aria-label={text.label}
        />
        {started ? null : (
          <button type="button" className={styles.cover} onClick={start} aria-label={`${text.play}: ${text.title}. ${text.lead}`}>
            <span className={styles.play}>
              <PlayIcon size={64} />
            </span>
            <span className={`wrap ${styles.text}`}>
              <strong className="title">{text.title}</strong>
              <span>{text.lead}</span>
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
