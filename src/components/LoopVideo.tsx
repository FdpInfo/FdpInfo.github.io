"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

type Props = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  toggle?: { play: string; pause: string };
  className?: string;
};

export function LoopVideo({
  src,
  poster,
  width,
  height,
  label,
  toggle,
  className,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (typeof IntersectionObserver === "undefined") return;
    let wanted = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting === visible) return;
        visible = entry.isIntersecting;
        if (!visible) {
          wanted = !video.paused;
          video.pause();
        } else if (wanted) {
          video.play().catch(() => {});
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const onToggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const video = (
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
      controls={!toggle}
      aria-label={toggle ? undefined : label}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />
  );

  if (!toggle) return <div className={className}>{video}</div>;

  return (
    <button
      type="button"
      className={className}
      aria-label={`${playing ? toggle.pause : toggle.play}: ${label}`}
      onClick={onToggle}
    >
      {video}
      {playing ? null : (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M5 3v10l8-5z" />
        </svg>
      )}
    </button>
  );
}
