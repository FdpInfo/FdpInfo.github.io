"use client";

import { useState, type CSSProperties } from "react";
import type { Draw, Options } from "../types";
import { useCount } from "./clock";
import { follows, paint, theme, themeInk } from "./ink";
import { Layer, Rect } from "./parts";
import { FULL, STYLES, healthColor, type Fighter } from "./targetStyles";

type Enemy = { name: string; tint?: string; mob?: boolean };

const HITS = [16.4, 13.1, 14.1, 9.7, 6, 7, 2.8, 0, 0, FULL, FULL];
const PACE = 1200;
const STAY = 5;
const ROUND = 30;
const FIRST = 9;
const EXPO = 6.93;
const COLUMNS = 2;

const MAIN: Enemy = { name: "Dummy" };
const GUESTS: readonly Enemy[] = [
  { name: "Player", tint: "hue-rotate(140deg)" },
  { name: "Zombie", tint: "hue-rotate(75deg) saturate(1.6)", mob: true },
  { name: "Dummy", tint: "hue-rotate(-70deg)" },
];
const CROWD = ["Multi Target", "Max Targets", "Padding", "Freeze Targets", "Only player"];

function fighterAt({ name, tint }: Enemy, tick: number): Fighter {
  const [before, health] = [tick - 1, tick].map((at) => (at < 0 ? HITS[0] : HITS[at % HITS.length]));
  return { name, tint, health, healing: health > before, hit: health < before ? String(tick) : undefined };
}

function Fight({ options, moving }: { options: Options; moving: boolean }) {
  const tick = useCount(moving, PACE);
  const crowd = CROWD.map((name) => options[name]).join();
  const [seen, setSeen] = useState(crowd);
  const [called, setCalled] = useState(-STAY);
  if (seen !== crowd) {
    setSeen(crowd);
    setCalled(tick);
  }

  const all = tick - called < STAY;
  const passing = tick >= FIRST ? (tick - FIRST) % ROUND : STAY;
  const guests = GUESTS.filter(({ mob }) => !mob || !options["Only player"])
    .slice(0, all ? GUESTS.length : passing < STAY ? 1 : 0)
    .slice(0, options["Multi Target"] ? Number(options["Max Targets"]) - 1 : 0)
    .map((enemy, index) => fighterAt(enemy, (all ? tick - called : passing) + HITS.length - 1 + index));
  const main = fighterAt(MAIN, tick);
  const fighters = options["Freeze Targets"] ? [main, ...guests] : [...guests.reverse(), main];

  const style = STYLES[String(options.Style)];
  const [left, top, right, bottom] = style.box(MAIN.name);
  const gap = Number(options.Padding);
  const lives = options.Color === "Health";
  const color = healthColor(fighters[0].health);
  const look = {
    options,
    moving,
    back: paint(options.Background),
    bar: lives ? color : theme(1),
    ink: lives ? color : themeInk(1),
  };
  return fighters.map((fighter, index) => (
    <Rect
      key={fighter === main ? "main" : fighter.name}
      x={(index % COLUMNS) * (right - left + gap)}
      y={Math.floor(index / COLUMNS) * (bottom - top + gap)}
      w={0}
      h={0}
    >
      {style.draw(fighter, look)}
    </Rect>
  ));
}

export const targets: Draw = ({ options, moving }) => {
  const style = String(options.Style);
  const ease = 2 ** (10 - Number(options["Health Speed"])) * EXPO;
  return {
    box: STYLES[style].box(MAIN.name),
    node: (
      <Layer
        moving={moving}
        turn={options.Color === "Client" || style === "Modern" || follows(options)}
        bare={style === "J3Ultimate"}
      >
        <div key={style} style={{ "--ease": `${Math.round(ease)}ms` } as CSSProperties}>
          <Fight options={options} moving={moving} />
        </div>
      </Layer>
    ),
  };
};
