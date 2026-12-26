"use client";

import type { ReactNode } from "react";
import client from "@/data/client.json";
import type { Color, Draw, Font, Options } from "../types";
import { useCount } from "./clock";
import { PIXEL, faceOf, wide, type Face } from "./fonts";
import { alphaOf, follows, modeInk, paint, paintInk, shaded } from "./ink";
import { Frame, Item, Layer, Rect, Words } from "./parts";
import { OWN_NAME } from "./samples";

const SCREEN_PX = 1 / 3;
const BLOCKS = 64;
const FEWEST = 24;
const EMPTY = "Text Element";

type LineProps = { options: Options; face: Face; y: number; moving: boolean };

function BlockText({ options, face, y, moving }: LineProps) {
  const left = BLOCKS - (useCount(moving, 700) % (BLOCKS - FEWEST));
  return (
    <Words
      face={face}
      x={2}
      y={y}
      text={`Blocks: §7${left}`}
      ink={modeInk(options, "Text", paintInk(options.Text), { x: 2, y })}
      shadow={Boolean(options.ShadowText)}
    />
  );
}

function Shaded({
  options,
  moving,
  bare,
  children,
}: {
  options: Options;
  moving: boolean;
  bare?: boolean;
  children: ReactNode;
}) {
  const flow = shaded(options, "Text") || shaded(options, "Background");
  return (
    <Layer moving={moving} turn={follows(options)} flow={flow} bare={bare}>
      {children}
    </Layer>
  );
}

export const blockCounter: Draw = ({ options, moving }) => {
  const face = faceOf(options.Font as Font);
  const lift = face === PIXEL ? 1 : 0;
  const width = wide(face, `Blocks: ${BLOCKS}`) + 4;
  const height = face.height + lift;
  const place = { w: width, h: height, radius: Number(options["Rounded-Radius"]) };
  return {
    box: [-1, -1, width + 1, height + 1],
    node: (
      <Shaded options={options} moving={moving}>
        <Rect {...place} ink={modeInk(options, "Background", paint(options.Background), { x: 0, y: 0 })} />
        <Frame {...place} line={1} ink={paint(options.Border)} />
        <BlockText options={options} face={face} y={2 - lift} moving={moving} />
      </Shaded>
    ),
  };
};

const SAMPLES: Record<string, string> = {
  x: "128.50",
  y: "72.00",
  z: "-64.50",
  xdp: "128.5",
  ydp: "72.0",
  zdp: "-64.5",
  velocity: "0.28",
  ping: "24",
  health: "20.00",
  maxhealth: "20.00",
  yaw: "90.00",
  pitch: "4.00",
  yawint: "90",
  pitchint: "4",
  food: "20",
  onground: "true",
  tbalance: "0ms",
  block: "false",
  sneak: "false",
  sprint: "true",
  inv: "false",
  serverslot: "0",
  clientslot: "0",
  bps: "5.61",
  blockamount: `${BLOCKS}`,
  username: OWN_NAME,
  clientname: "FDPCLIENT",
  clientversion: "b18",
  clientcommit: `git-${client.commit}`,
  clientauthor: "Zywl",
  fps: "120",
  serverip: "play.example.net",
  cps: "8",
  lcps: "8",
  mcps: "0",
  rcps: "0",
  pps_sent: "20",
  pps_received: "48",
};

function filled(text: string): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  const values: Record<string, string> = {
    ...SAMPLES,
    date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    time: `${pad(now.getHours())}:${pad(now.getMinutes())}`,
  };
  return text.replace(/%([^%]+)%/g, (whole, name: string) => values[name.toLowerCase()] ?? whole);
}

function Line({ options, face, y, moving }: LineProps) {
  useCount(moving, 1000);
  return (
    <Words
      face={face}
      y={y}
      text={filled(String(options.DisplayText) || EMPTY)}
      ink={modeInk(options, "Text", paintInk(options.Color), { x: 0, y })}
      shadow={Boolean(options.Shadow)}
    />
  );
}

export const text: Draw = ({ options, moving }) => {
  const face = faceOf(options.Font as Font);
  const lift = face === PIXEL ? 1 : 0;
  const shown = String(options.DisplayText) || EMPTY;
  const block = Boolean(options.ShowBlock);
  const grown = Number(options["Background-Scale"]) * (block ? 1.2 : 1);
  const [x, y] = block ? [-16 * grown, -3 * grown] : [-2 * grown, (-2 - lift) * grown];
  const right = wide(face, filled(shown)) + grown;
  const bottom = 1 + (block ? 0 : lift) + (face.height + 2) * grown;
  const place = { x, y, w: right - x, h: bottom - y, radius: Number(options["RoundedBackGround-Radius"]) };
  const line = options.BackgroundBorder as Color;
  return {
    box: [x, y, right, bottom],
    node: (
      <Shaded options={options} moving={moving} bare>
        <Rect {...place} ink={modeInk(options, "Background", paint(options.Background), { x, y })} />
        {alphaOf(line) ? (
          <Frame {...place} line={Number(options["BackgroundBorder-Width"]) * SCREEN_PX} ink={paint(line)} />
        ) : null}
        {block ? <Item name="grass" x={-18} y={-3} /> : null}
        <Line options={options} face={face} y={2 - lift} moving={moving && shown.includes("%")} />
      </Shaded>
    ),
  };
};
