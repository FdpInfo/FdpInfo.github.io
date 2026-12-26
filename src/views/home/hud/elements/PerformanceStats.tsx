"use client";

import type { Draw, Font, Options } from "../types";
import { useCount } from "./clock";
import { faceOf, wide, type Face } from "./fonts";
import { follows, paintInk } from "./ink";
import { Layer, Rect, Words, area } from "./parts";

type Look = { options: Options; face: Face; width: number };
type Series = { label: string; count: number; step: number; least: number; at: (tick: number) => number };

const PAD = 4;
const GAP = 4;
const UNDER = 2;
const PLOT = 22;
const NARROWEST = 114;
const DIP = 17;
const [LOWEST, HIGHEST] = [52, 120];
const MEMORY = 2048;

function fpsAt(tick: number): number {
  return tick % DIP === 11 ? LOWEST : HIGHEST - ((tick * 7) % 4);
}

function frameAt(tick: number): number {
  return 1000 / fpsAt(tick) + ((tick * 13) % 9) / 20;
}

function renderAt(tick: number): number {
  return frameAt(tick) - 2;
}

const HISTORY: Record<string, Series> = {
  FPS: { label: "FPS history", count: 60, step: 30, least: 60, at: fpsAt },
  "Render Time (ms)": { label: "Render time (ms)", count: 120, step: 5, least: 20, at: renderAt },
};

const LINES: readonly [option: string, text: (tick: number) => string][] = [
  [
    "ShowFPS",
    (tick) => {
      const fps = fpsAt(tick);
      return `FPS: ${fps} (avg: ${(fps - 0.6).toFixed(1)}, min: ${LOWEST}, max: ${HIGHEST})`;
    },
  ],
  [
    "ShowFrameTime",
    (tick) => {
      const frame = frameAt(tick);
      return `Frame: ${frame.toFixed(2)}ms (avg: ${(frame + 0.04).toFixed(2)}ms)`;
    },
  ],
  ["ShowFramePercentiles", () => "1%: 11.80ms | 0.1%: 19.23ms"],
  [
    "ShowMemory",
    (tick) => {
      const used = 812 + ((tick * 19) % 300);
      return `Memory: ${used}MB / ${MEMORY}MB (${Math.round((used / MEMORY) * 100)}%)`;
    },
  ],
  ["ShowGC", () => "GC: 12 collections, 96ms total (avg: 8ms)"],
  ["ShowThreads", () => "Threads: 42"],
  ["ShowCPU", (tick) => `CPU: Process ${12 + (tick % 4)}% | System ${30 + (tick % 5)}%`],
  ["ShowAllocation", (tick) => `Alloc: ${(35.2 + ((tick * 11) % 7) / 4).toFixed(2)} MB/s`],
];

function linesAt(options: Options, tick: number): string[] {
  return LINES.filter(([option]) => options[option]).map(([, text]) => text(tick));
}

function topOf({ count, step, least, at }: Series): number {
  const peak = Math.max(...Array.from({ length: count }, (_, index) => at(index)));
  return Math.max(least, Math.ceil(peak / step) * step);
}

function captionOf(series: Series): string {
  return `${series.label} | 0-${topOf(series)}`;
}

type GraphProps = { series: Series; tick: number; width: number; y: number; ink: string };

function Graph({ series, tick, width, y, ink }: GraphProps) {
  const { count, at } = series;
  const top = topOf(series);
  const points = Array.from({ length: count }, (_, index) => {
    const x = 1 + ((width - 2) * index) / (count - 1);
    return `${x.toFixed(1)} ${(PLOT - 1 - (PLOT - 2) * (at(tick + index) / top)).toFixed(1)}`;
  });
  return (
    <svg
      viewBox={`0 0 ${width} ${PLOT}`}
      style={{ position: "absolute", maxWidth: "none", ...area({ y, w: width, h: PLOT }) }}
      fill="none"
      stroke={ink}
      strokeWidth={0.5}
      strokeLinejoin="round"
    >
      <path d={`M1 1H${width - 1}M1 ${PLOT - 1}H${width - 1}`} opacity={0.22} />
      <path d={`M${points.join("L")}`} />
    </svg>
  );
}

function colorOf(options: Options, fps: number): string {
  if (options.ColorMode !== "FPS-Based") return paintInk(options.Color);
  if (fps >= Number(options.GoodFPSThreshold)) return "#0f0";
  return fps >= Number(options.MediumFPSThreshold) ? "#ff0" : "#f00";
}

function Stats({ look: { options, face, width }, moving }: { look: Look; moving: boolean }) {
  const tick = useCount(moving, 1000);
  const lines = linesAt(options, tick);
  const series = HISTORY[String(options.History)];
  const ink = colorOf(options, fpsAt(tick));
  const look = { face, ink, shadow: Boolean(options.Shadow) };
  const next = lines.length * face.height + (lines.length ? GAP : 0);
  return (
    <>
      {lines.map((text, index) => (
        <Words key={index} {...look} y={index * face.height} text={text} />
      ))}
      {series ? (
        <>
          <Words {...look} y={next} text={captionOf(series)} />
          <Graph series={series} tick={tick} width={width} y={next + face.height + UNDER} ink={ink} />
        </>
      ) : null}
    </>
  );
}

export const performanceStats: Draw = ({ options, moving }) => {
  const face = faceOf(options.Font as Font);
  const series = HISTORY[String(options.History)];
  const lines = Array.from({ length: DIP }, (_, tick) => linesAt(options, tick));
  const count = lines[0].length;
  const width = Math.max(
    0,
    ...lines.flat().map((text) => wide(face, text)),
    ...(series ? [NARROWEST, wide(face, captionOf(series))] : [])
  );
  const height = count * face.height + (series ? (count ? GAP : 0) + face.height + UNDER + PLOT : 0);
  return {
    box: [-PAD, -PAD, width + PAD, height + PAD],
    node: (
      <Layer moving={moving} turn={follows(options)} bare={!options.Background}>
        {options.Background ? (
          <Rect
            x={-PAD}
            y={-PAD}
            w={width + PAD * 2}
            h={height + PAD * 2}
            ink={`rgb(0 0 0 / ${Number(options.BackgroundAlpha) / 255})`}
          />
        ) : null}
        <Stats look={{ options, face, width }} moving={moving} />
      </Layer>
    ),
  };
};
