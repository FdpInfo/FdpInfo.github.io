"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import {
  ExpandIcon,
  MutedIcon,
  PauseIcon,
  PlayIcon,
  ShrinkIcon,
  SoundIcon,
} from "@/components/icons";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { letterOf } from "@/lib/keys";
import styles from "./Bar.module.css";
import { clock, control, FILM_EVENTS } from "./film";

const REST = 2400;
const JUMP = 5;
const LOUDER = 0.1;

type Props = {
  video: RefObject<HTMLVideoElement | null>;
  frame: RefObject<HTMLDivElement | null>;
};

export function Bar({ video, frame }: Props) {
  const { video: text } = useT("home");
  const first = useRef<HTMLButtonElement>(null);
  const position = useRef<HTMLInputElement>(null);
  const film = useMemo(() => control(video, frame), [video, frame]);
  const [playing, setPlaying] = useState(true);
  const [busy, setBusy] = useState(true);
  const [volume, setVolume] = useState(0.5);
  const [second, setSecond] = useState(0);
  const [length, setLength] = useState(0);
  const [full, setFull] = useState(false);

  useEffect(() => {
    first.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const [clip, slider] = [video.current, position.current];
    if (!clip || !slider) return;
    let next = 0;
    const draw = () => {
      cancelAnimationFrame(next);
      const { currentTime, duration, buffered, paused } = clip;
      const whole = duration || 1;
      const ready = buffered.length ? buffered.end(buffered.length - 1) : 0;
      slider.max = String(whole);
      slider.value = String(currentTime);
      slider.parentElement?.style.setProperty("--part", String(currentTime / whole));
      slider.parentElement?.style.setProperty("--ready", String(ready / whole));
      setSecond(Math.floor(currentTime));
      if (!paused) next = requestAnimationFrame(draw);
    };
    const read = () => {
      setPlaying(!clip.paused);
      setBusy(!clip.paused && clip.readyState < clip.HAVE_FUTURE_DATA);
      setVolume(clip.muted ? 0 : clip.volume);
      setLength(clip.duration || 0);
      draw();
    };
    FILM_EVENTS.forEach((name) => clip.addEventListener(name, read));
    read();
    return () => {
      cancelAnimationFrame(next);
      FILM_EVENTS.forEach((name) => clip.removeEventListener(name, read));
    };
  }, [video]);

  useEffect(() => {
    const [clip, box] = [video.current, frame.current];
    if (!clip || !box) return;
    const listening = new AbortController();
    const { signal } = listening;
    let timer = 0;
    let slept = false;

    const wake = () => {
      delete box.dataset.idle;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!clip.paused) box.dataset.idle = "";
      }, REST);
    };
    const press = ({ pointerType }: PointerEvent) => {
      slept = pointerType !== "mouse" && "idle" in box.dataset;
      wake();
    };
    const click = () => {
      if (!slept) film.toggle();
    };
    const key = (event: KeyboardEvent) => {
      wake();
      const { target, key: name, repeat } = event;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const onVolume = target instanceof HTMLInputElement && target !== position.current;
      const acts: Record<string, () => void> = {
        k: film.toggle,
        m: film.mute,
        f: film.fill,
        ...(target instanceof HTMLButtonElement ? null : { " ": film.toggle }),
        ...(onVolume
          ? null
          : {
              ArrowLeft: () => film.jump(-JUMP),
              ArrowRight: () => film.jump(JUMP),
              ArrowUp: () => film.louder(LOUDER),
              ArrowDown: () => film.louder(-LOUDER),
              Home: () => film.seek(0),
              End: () => film.seek(clip.duration),
            }),
      };
      const act = acts[name] ?? acts[letterOf(event)];
      if (!act) return;
      event.preventDefault();
      if (!repeat || name.startsWith("Arrow")) act();
    };

    box.addEventListener("pointermove", wake, { signal });
    box.addEventListener("pointerdown", press, { signal, capture: true });
    box.addEventListener("focusin", wake, { signal });
    box.addEventListener("keydown", key, { signal });
    clip.addEventListener("click", click, { signal });
    clip.addEventListener("dblclick", film.fill, { signal });
    clip.addEventListener("play", wake, { signal });
    clip.addEventListener("pause", wake, { signal });
    document.addEventListener(
      "fullscreenchange",
      () => setFull(document.fullscreenElement === box),
      { signal }
    );
    wake();
    return () => {
      listening.abort();
      window.clearTimeout(timer);
      delete box.dataset.idle;
    };
  }, [video, frame, film]);

  const toggle = playing ? text.pause : text.resume;
  const sound = volume ? text.mute : text.sound;
  const size = full ? text.small : text.full;

  return (
    <div className={`wrap ${styles.place}`}>
      <div className={styles.bar} role="group" aria-label={text.controls}>
        <button
          ref={first}
          type="button"
          className={styles.play}
          aria-label={toggle}
          data-tip={`${toggle} (K)`}
          onClick={film.toggle}
        >
          {playing ? <PauseIcon size={26} /> : <PlayIcon size={26} />}
        </button>
        <span className={styles.time} aria-hidden="true">
          {clock(second)}
        </span>
        <span className={`${styles.rail} ${styles.position}`} data-busy={busy || undefined}>
          <input
            ref={position}
            type="range"
            min={0}
            step="any"
            defaultValue={0}
            aria-label={text.position}
            aria-valuetext={fill(text.time, { at: clock(second), length: clock(length) })}
            onChange={(event) => film.seek(event.currentTarget.valueAsNumber)}
          />
        </span>
        <span className={styles.time} aria-hidden="true">
          {clock(length)}
        </span>
        <button
          type="button"
          aria-label={sound}
          data-tip={`${sound} (M)`}
          onClick={film.mute}
        >
          {volume ? <SoundIcon size={24} /> : <MutedIcon size={24} />}
        </button>
        <span
          className={`${styles.rail} ${styles.volume}`}
          style={{ "--part": volume } as CSSProperties}
        >
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            aria-label={text.volume}
            aria-valuetext={`${Math.round(volume * 100)}%`}
            onChange={(event) => film.setVolume(event.currentTarget.valueAsNumber)}
          />
        </span>
        {film.canFill() ? (
          <button type="button" aria-label={size} data-tip={`${size} (F)`} onClick={film.fill}>
            {full ? <ShrinkIcon size={24} /> : <ExpandIcon size={24} />}
          </button>
        ) : null}
      </div>
    </div>
  );
}
