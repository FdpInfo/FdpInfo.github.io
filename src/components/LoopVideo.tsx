"use client";

import { useRef } from "react";
import { asset } from "@/lib/asset";
import { useT } from "@/lib/i18n/client";
import { PlayIcon } from "./icons";
import styles from "./LoopVideo.module.css";
import { useClip } from "./useClip";

type Props = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  className?: string;
};

export function LoopVideo({ src, poster, width, height, label, className }: Props) {
  const { clip } = useT("common");
  const ref = useRef<HTMLVideoElement>(null);
  const { playing, toggle, events } = useClip(ref);
  return (
    <button
      type="button"
      className={`${styles.clip} ${className ?? ""}`}
      aria-label={`${playing ? clip.pause : clip.play}: ${label}`}
      onClick={toggle}
    >
      <video
        ref={ref}
        src={asset(src)}
        poster={asset(poster)}
        width={width}
        height={height}
        preload="none"
        muted
        loop
        playsInline
        tabIndex={-1}
        {...events}
      />
      {playing ? null : (
        <span className={styles.play}>
          <PlayIcon size={26} />
        </span>
      )}
    </button>
  );
}
