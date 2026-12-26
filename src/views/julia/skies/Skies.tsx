"use client";

import { useEffect, useRef, useState } from "react";
import { useCalm, useGui, useOn } from "@/gui/store";
import { useT } from "@/lib/i18n/client";
import { Cards } from "./Cards";
import { SKIES, viewOf, type Values } from "./catalog";
import { colorsNow, colorsOf } from "./colors";
import { keepSky, savedSky } from "./saved";
import { Settings } from "./Settings";
import styles from "./Skies.module.css";
import { Take } from "./Take";
import { useEngine } from "./useEngine";
import { View } from "./View";

const LIVE_CARDS = "(min-width: 960px) and (hover: hover)";
const STILL_CARD = "the_watcher";
const FOLLOW = 90;

export function Skies() {
  const text = useT("skies");
  const parts = {
    canvas: useRef<HTMLCanvasElement>(null),
    view: useRef<HTMLDivElement>(null),
    tape: useRef<HTMLSpanElement>(null),
  };
  const list = useRef<HTMLDivElement>(null);
  const [sky, setSky] = useState(SKIES[0]);
  const [yaw, setYaw] = useState<number | null>(null);
  const [values, setValues] = useState<Record<string, Values>>({});
  const [dyed, setDyed] = useState(false);
  const [wish, setWish] = useState<"play" | "pause" | null>(null);
  const frozen = useOn("Freeze");
  const calm = useCalm();
  const loaded = useRef(false);
  const theme = useGui((state) => state.theme);
  const view = viewOf(sky, values[sky.id]);
  const { yaw: east, pitch: up } = view;
  const { engine, live, broken, stopped } = useEngine(parts, view, (rest) =>
    setYaw((now) => (now === null ? null : rest))
  );
  const playing = wish ? wish === "play" : !frozen && !calm;
  const started = live !== null;
  const still = stopped || broken.includes(sky.id);

  useEffect(() => {
    const saved = savedSky();
    if (!saved) return;
    setSky(saved.sky);
    setValues(saved.values);
    setDyed(saved.dyed);
  }, []);

  useEffect(() => {
    if (loaded.current) keepSky({ sky, values, dyed });
    loaded.current = true;
  }, [sky, values, dyed]);

  useEffect(() => setWish((now) => (now === "pause" ? now : null)), [frozen, calm]);

  useEffect(() => engine?.play(playing, !calm), [engine, playing, calm]);

  useEffect(() => {
    if (!engine) return;
    for (const { id, options } of SKIES) {
      const own = values[id];
      if (own) for (const { id: name, value } of options) engine.set(id, name, own[name] ?? value);
    }
  }, [engine, values]);

  useEffect(() => {
    setYaw(null);
    engine?.follow(sky.id, calm);
  }, [engine, sky, east, up]);

  useEffect(() => engine?.show(sky.id, calm), [engine, sky]);

  useEffect(() => {
    if (!engine || !started) return;
    const wide = window.matchMedia(LIVE_CARDS);
    const nodes = [...(list.current?.children ?? [])] as HTMLElement[];
    const all = SKIES.map(({ id }, i) => ({ id, node: nodes[i] })).filter(({ id }) => id !== STILL_CARD);
    const place = () => engine.live(wide.matches ? all : []);
    place();
    wide.addEventListener("change", place);
    return () => wide.removeEventListener("change", place);
  }, [engine, started]);

  useEffect(() => {
    if (!engine || !dyed) return;
    const follow = () => {
      if (engine.seen) engine.paint(colorsNow());
    };
    follow();
    const timer = window.setInterval(follow, FOLLOW);
    return () => {
      window.clearInterval(timer);
      engine.paint(null);
    };
  }, [engine, dyed]);

  return (
    <section id="skies" className={`section ${styles.skies}`}>
      <div className="wrap">
        <div className={styles.top}>
          <h2 className="title">{text.title}</h2>
          <p className="lead">{stopped ? text.leadStill : text.lead}</p>
        </div>
        <div className={styles.piece} data-hold={dyed || undefined}>
          <View
            parts={parts}
            sky={sky}
            view={view}
            engine={engine}
            live={live}
            yaw={yaw}
            playing={playing}
            onTurn={setYaw}
            onPlay={(play) => setWish(play ? "play" : "pause")}
          />
          <Cards sky={sky} values={values} list={list} onPick={setSky} />
          <Settings
            sky={sky}
            values={values[sky.id]}
            still={still}
            dyed={dyed}
            onDye={setDyed}
            onChange={(own) => setValues((all) => ({ ...all, [sky.id]: own }))}
          />
          <Take sky={sky} values={values[sky.id]} colors={dyed ? colorsOf(theme) : null} />
        </div>
        <p className={styles.land}>{text.land}</p>
      </div>
    </section>
  );
}
