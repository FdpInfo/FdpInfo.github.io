"use client";

import type { Draw, Font, Options } from "../types";
import { useCount } from "./clock";
import { faceOf, wide, type Face } from "./fonts";
import { follows, isColor, paint, paintInk } from "./ink";
import { Layer, Rect, Words } from "./parts";

const TITLE = "§e§lISLANDS";
const REFILL = 135;
const DOMAIN = /[a-z0-9-]+\.[a-z]{2,}/;
const REPLACED: Record<string, string> = {
  None: "",
  Client: "§eFDPCLIENT",
  Website: "§efdpinfo.github.io",
};

function linesAt(second: number): string[] {
  const left = REFILL - (second % REFILL);
  return [
    "§712/26/26",
    "",
    "Map: §aSkyforge",
    "Players: §a12",
    "Kills: §a3",
    "",
    "Next event:",
    `§aRefill ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`,
    "",
    "§eplay.example.net",
  ];
}

const FIRST = linesAt(0);
const COUNT = FIRST.length;

function scored(line: string, index: number, options: Options): string {
  return options.Number ? `${line}: §c${COUNT - index}` : line;
}

type LinesProps = { options: Options; face: Face; x: number; end: number; moving: boolean };

function Lines({ options, face, x, end, moving }: LinesProps) {
  const second = useCount(moving, 1000);
  const look = { face, ink: paintInk(options.TextColor), shadow: Boolean(options.Shadow) };
  const server = REPLACED[String(options.ServerIP)];
  return linesAt(second).map((line, index) => {
    const y = (index + 1) * face.height;
    const score = `§c${COUNT - index}`;
    const text = server !== undefined && DOMAIN.test(line) ? server : line;
    return (
      <span key={index}>
        <Words {...look} x={x} y={y} text={text} />
        {options.Number ? <Words {...look} x={end - wide(face, score)} y={y} text={score} /> : null}
      </span>
    );
  });
}

export const scoreboard: Draw = ({ options, horizontal, moving }) => {
  const face = faceOf(options.Font as Font);
  const left = horizontal === "Left";
  const line = face.height;
  const texts = [TITLE, ...FIRST.map((text, index) => scored(text, index, options))];
  const widest = Math.max(...texts.map((text) => wide(face, text)));
  const extra = options.DrawRectOnTitle ? Number(options.TitleRectExtraHeight) : 0;
  const [low, high] = left ? [-7, widest + 7] : [-widest - 7, 7];
  const top = -4 - extra;
  const bottom = COUNT * line + line + 2;
  const radius = Number(options["Rounded-Radius"]);
  const { Rect: bar, RectangleColor: color } = options;
  const band = isColor(color) && color.follow;
  const [west, east] = [bar && left ? 0 : radius, bar && !left ? 0 : radius];
  const [first, last] = left ? [radius, 0] : [0, radius];
  const size = (bottom - top) / COUNT;

  return {
    box: [low - (bar && left ? 5 : 0), top, high + (bar && !left ? 5 : 0), bottom],
    node: (
      <Layer moving={moving} turn={follows(options)} flow={band}>
        <Rect
          x={low}
          y={top}
          w={high - low}
          h={bottom - top}
          ink={paint(options.BackgroundColor)}
          radius={[west, east, east, west]}
          style={{ overflow: "hidden" }}
        >
          <Rect x={-low} y={-top} w={0} h={0}>
            {options.DrawRectOnTitle ? (
              <Rect
                x={low}
                y={top}
                w={high - low}
                h={line - extra + Number(options.TitleRectHeightPadding) - top}
                ink={paint(options.TitleRectColor)}
              />
            ) : null}
            <Words
              face={face}
              x={(low + high) / 2 - wide(face, TITLE) / 2}
              y={-extra}
              text={TITLE}
              ink={paintInk(options.TextColor)}
              shadow={Boolean(options.Shadow)}
            />
            <Lines options={options} face={face} x={left ? -3 : -widest - 3} end={high - 7} moving={moving} />
          </Rect>
        </Rect>
        {bar ? (
          <Rect
            x={left ? low - 4 : high}
            y={top}
            w={4}
            h={bottom - top}
            radius={[first, last, last, first]}
            ink={band ? undefined : paint(color)}
            style={{ overflow: "hidden" }}
          >
            {band
              ? FIRST.map((_, index) => (
                  <Rect
                    key={index}
                    y={index * size}
                    w={4}
                    h={size}
                    ink={`hsl(calc(var(--flow) * 360deg + ${(COUNT - index) * 14.4}deg) 100% 50%)`}
                  />
                ))
              : null}
          </Rect>
        ) : null}
      </Layer>
    ),
  };
};
