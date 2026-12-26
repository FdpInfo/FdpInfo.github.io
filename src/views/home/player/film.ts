import type { RefObject } from "react";

export const FILM_EVENTS = [
  "play",
  "pause",
  "ended",
  "playing",
  "waiting",
  "canplay",
  "seeking",
  "seeked",
  "progress",
  "loadedmetadata",
  "volumechange",
] as const;

const HALF = 0.5;

type Clip = HTMLVideoElement & { webkitEnterFullscreen?: () => void };
type Turn = ScreenOrientation & { lock?: (way: string) => Promise<void> };

export function clock(seconds: number): string {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function control(
  video: RefObject<HTMLVideoElement | null>,
  frame: RefObject<HTMLElement | null>
) {
  const seek = (to: number) => {
    const clip = video.current;
    if (clip) clip.currentTime = Math.min(Math.max(0, to), clip.duration || 0);
  };
  const setVolume = (to: number) => {
    const clip = video.current;
    if (!clip) return;
    clip.volume = Math.min(1, Math.max(0, to));
    clip.muted = clip.volume === 0;
  };

  return {
    seek,
    setVolume,
    jump: (by: number) => seek((video.current?.currentTime ?? 0) + by),
    louder: (by: number) => {
      const clip = video.current;
      if (clip) setVolume((clip.muted ? 0 : clip.volume) + by);
    },
    mute: () => {
      const clip = video.current;
      if (!clip) return;
      const silent = clip.muted || clip.volume === 0;
      if (silent && clip.volume === 0) clip.volume = HALF;
      clip.muted = !silent;
    },
    toggle: () => {
      const clip = video.current;
      if (clip?.paused) clip.play().catch(() => {});
      else clip?.pause();
    },
    canFill: () => document.fullscreenEnabled || !!(video.current as Clip | null)?.webkitEnterFullscreen,
    fill: () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (document.fullscreenEnabled) {
        frame.current
          ?.requestFullscreen()
          .then(() => (screen.orientation as Turn).lock?.("landscape"))
          .catch(() => {});
      } else (video.current as Clip | null)?.webkitEnterFullscreen?.();
    },
  };
}
