"use client";

import type { ReactNode } from "react";
import { CategoryIcon } from "@/gui/icons";
import type { Draw, Options } from "../types";
import { useCount } from "./clock";
import { INTER_15, wide } from "./fonts";
import { themeBack, themeInk } from "./ink";
import { Glyph, Icon, Layer, Rect, Words } from "./parts";
import { OWN_NAME } from "./samples";

type Pill = { x: number; y: number; w: number; icon: ReactNode; text: string; shown: boolean };

const START = 4;
const GAP = 5;
const HEIGHT = 20;
const BACK = 120 / 255;
const DROP = { x: 0.5, y: 0.5, ink: "rgb(0 0 0 / 0.5)" };

const LIVE = [
  { fps: 120, ping: 24, speed: "5.61" },
  { fps: 118, ping: 26, speed: "5.58" },
  { fps: 121, ping: 24, speed: "5.61" },
  { fps: 119, ping: 25, speed: "4.32" },
];

function pillsOf(options: Options, modules: readonly string[], tick: number): Pill[] {
  const { fps, ping, speed } = LIVE[tick % LIVE.length];
  const shows = (name: string) => Boolean(options[`Show ${name}`]);
  const third = shows("Biome + Light") || shows("Dimension");
  const guard = shows("Anticheat") && modules.includes("AntiCheatDetector");
  const rows: [ReactNode, string, boolean, boolean?][][] = [
    [
      [<Icon key="title" name="comet" />, "FDP", true],
      [<CategoryIcon key="name" category="player" />, OWN_NAME, shows("Player Name")],
      [<Icon key="fps" name="chart" />, `${fps} FPS`, shows("FPS")],
    ],
    [
      [<Icon key="position" name="compass" />, "128 72 -64", shows("Position")],
      [<Icon key="ping" name="signal" />, `${ping} Ping`, shows("Ping")],
      [<CategoryIcon key="online" category="visual" />, "Online 12", shows("Online")],
    ],
    [
      [<Icon key="biome" name="moon" />, "Plains 15", shows("Biome + Light"), true],
      [<Icon key="dimension" name="info" />, "World Overworld", shows("Dimension"), true],
    ],
    [
      [<Icon key="tps" name="keyboard" />, "TPS: 20.00", shows("TPS")],
      [<Icon key="bps" name="toggle" />, `BPS: ${speed}`, shows("BPS")],
      [<Icon key="anticheat" name="target" />, "None", guard],
    ],
  ];
  return rows.flatMap((row, index) => {
    const y = START + (index === 3 && !third ? 2 : index) * (HEIGHT + GAP);
    let x = START;
    return row.map(([icon, text, shown, closes]): Pill => {
      const pill = { x, y, w: 22.5 + wide(INTER_15, text), icon, text, shown };
      if (shown || !closes) x += pill.w + GAP;
      return pill;
    });
  });
}

type PillsProps = { options: Options; modules: readonly string[]; moving: boolean };

function Pills({ options, modules, moving }: PillsProps) {
  const tick = useCount(moving, 2000);
  return pillsOf(options, modules, tick).map(({ x, y, w, icon, text, shown }, index) =>
    shown ? (
      <Rect key={index} x={x} y={y} w={w} h={HEIGHT} radius={2} ink={themeBack(0, BACK)}>
        <Glyph x={5} y={5.5} size={9} ink={themeInk()} drop={DROP}>
          {icon}
        </Glyph>
        <Words face={INTER_15} x={17.5} y={8.5} text={text} ink={index ? "#fff" : themeInk()} shadow={!index} />
      </Rect>
    ) : null
  );
}

export const watermark: Draw = ({ options, moving, modules }) => {
  const pills = pillsOf(options, modules, 0);
  const counted = pills.slice(0, 9).filter(({ shown }, index) => shown || index < 6);
  return {
    box: [0, 0, Math.max(...counted.map(({ x, w }) => x + w)), pills[8].y + HEIGHT],
    node: (
      <Layer moving={moving} turn>
        <Pills options={options} modules={modules} moving={moving} />
      </Layer>
    ),
  };
};
