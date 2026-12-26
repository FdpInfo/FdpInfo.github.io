"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useOn } from "@/gui/store";
import { onSight } from "@/lib/sight";

export function useClip(
  ref: RefObject<HTMLVideoElement | null>,
  source?: string,
  shown = true
) {
  const fast = useOn("Speed");
  const frozen = useOn("Freeze");
  const moving = useOn("Animations");
  const [playing, setPlaying] = useState(false);
  const visible = useRef(false);
  const wanted = useRef(true);
  const stopped = frozen || !moving || !shown;
  const halt = useRef(stopped);
  halt.current = stopped;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wanted.current = false;
    }
    return onSight(
      video,
      ({ isIntersecting }) => {
        visible.current = isIntersecting;
        if (!isIntersecting) video.pause();
        else if (wanted.current && !halt.current) video.play().catch(() => {});
      },
      { threshold: 0.15 }
    );
  }, [ref, source]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (stopped) video.pause();
    else if (visible.current && wanted.current) video.play().catch(() => {});
  }, [ref, stopped, source]);

  useEffect(() => {
    if (ref.current) ref.current.playbackRate = fast ? 2 : 1;
  }, [ref, fast, source, playing]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    wanted.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return {
    playing,
    toggle,
    events: {
      onPlay: () => setPlaying(true),
      onPause: () => setPlaying(false),
    },
  };
}
