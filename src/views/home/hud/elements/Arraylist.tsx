"use client";

import { useState, type CSSProperties } from "react";
import { CategoryIcon } from "@/gui/icons";
import { displayName } from "@/gui/live";
import { MODULES, type Category } from "@/lib/client-data";
import type { Color, Draw, Font, Options } from "../types";
import { faceOf, wide, type Face } from "./fonts";
import {
  K,
  alphaOf,
  clear,
  follows,
  gradient,
  hashOf,
  hue,
  paint,
  paintInk,
  pulse,
  rainbow,
  theme,
  themeInk,
  type Corner,
  type Ink,
} from "./ink";
import css from "./Arraylist.module.css";
import { Glyph, Layer, Rect, Words, dropOf, shift } from "./parts";
import { TAGS } from "./samples";

const CATEGORY_OF = new Map(MODULES.map(({ name, category }) => [name, category]));
const FRAME = 1000 / 60;

const PAINTS = {
  Text: ["Text-Mode", "TextColor", "Text-Fade", "Text-Fade-Distance"],
  Rect: ["Rect-ColorMode", "RectColor", "Rect-Fade", "Rect-Fade-Distance"],
  Background: ["Background-Mode", "BackgroundColor", "Background-Fade", "Background-Fade-Distance"],
  Icon: ["IconColorMode", "IconColor", "IconFadeColor", "IconFadeDistance"],
} as const;

type Paint = keyof typeof PAINTS;
type Stage = "in" | "on" | "out";
type Entry = { name: string; stage: Stage };
type Line = { name: string; category: Category; text: string; width: number };
type Bar = [x: number, y: number, w: number, h: number, corners?: string];
type Sheet = {
  options: Options;
  face: Face;
  left: boolean;
  down: boolean;
  step: number;
  icons: boolean;
};

function cased(text: string, mode: unknown): string {
  if (mode === "Uppercase") return text.toUpperCase();
  return mode === "Lowercase" ? text.toLowerCase() : text;
}

function lineOf(name: string, options: Options, face: Face): Line {
  const shown = displayName(name);
  const spaced = options.SpacedModules ? shown.replace(/([a-z])(?=[A-Z])/g, "$1 ") : shown;
  const style = String(options.TagsStyle);
  const [open, close] = style === "Space" ? ["", ""] : style.length === 2 ? style : [`${style} `, ""];
  const tag = options.Tags ? TAGS[name] : undefined;
  const text =
    cased(spaced, options.ModuleCase) +
    (tag ? `${options.TagsArrayColor ? " " : " §7"}${open}${cased(tag, options.TagsCase)}${close}` : "");
  return { name, category: CATEGORY_OF.get(name) ?? "client", text, width: wide(face, text) };
}

function linesOf(names: readonly string[], options: Options, face: Face): Line[] {
  return names
    .map((name) => lineOf(name, options, face))
    .sort((a, b) => b.width - a.width || (a.name < b.name ? -1 : 1));
}

function inkOf(kind: Paint, options: Options, index: number, name: string, corner: Corner): Ink {
  const [mode, custom, fade, distance] = PAINTS[kind];
  switch (options[mode]) {
    case "Theme":
      return kind === "Text" || kind === "Icon" ? themeInk(index) : theme(index);
    case "Fade":
      return pulse(options[fade], (index * Number(options[distance])) / 100);
    case "Random":
      return hue(hashOf(name), Number(options["Random-Saturation"]), Number(options["Random-Brightness"]));
    case "Rainbow":
      return rainbow(options, corner);
    case "Gradient":
      return gradient(options, kind, corner);
    default:
      return kind === "Text" ? paintInk(options[custom]) : paint(options[custom]);
  }
}

function barsOf(
  sheet: Sheet,
  edge: number,
  gap: number,
  first: boolean,
  last: boolean
): { fixed: Bar[]; sliding: Bar[] } {
  const { options, left, down, step } = sheet;
  const flip = ([x, y, w, h, corners]: Bar): Bar => [x, down ? step - y - h : y, w, h, corners];
  const ends = [first ? (down ? "b" : "t") : "", last ? (down ? "t" : "b") : ""].join("");
  const line = (y: number): Bar => (left ? [0, y, 3, 1, "tb"] : [edge - 2, y, 2 - edge, 1, "tb"]);
  const under = left ? step : Number(options.TextHeight);
  const fixed: Bar[] = [];
  const sliding: Bar[] = [];
  switch (options["Rect-Mode"]) {
    case "Left":
      if (left) fixed.push([0, 0, 3, step, ends]);
      else sliding.push([edge - 5, 0, 3, step, "tb"]);
      break;
    case "Right":
      if (left) sliding.push([edge + 2, 0, 3, step, "tb"]);
      else fixed.push([-3, 0, 3, step, ends]);
      break;
    case "Outline":
      fixed.push([-1, -1, 1, step + 1]);
      if (left) {
        sliding.push([edge + 1, -1, 1, step + 1], [edge + 1, -1, 1 + gap, 1]);
        if (first) sliding.push([-1, -1, edge + 3, 1]);
        if (last) sliding.push([-1, step, edge + 3, 1]);
      } else {
        sliding.push([edge - 3, 0, 1, step], [edge - 3 - gap, 0, 1 + gap, 1]);
        if (first) sliding.push([edge - 3, -1, 3 - edge, 1]);
        if (last) sliding.push([edge - 3, step, 3 - edge, 1]);
      }
      break;
    case "Special":
      if (first) sliding.push(line(-1));
      if (last) sliding.push(line(under));
      break;
    case "Top":
      if (first) sliding.push(line(-1));
  }
  return { fixed: fixed.map(flip), sliding: sliding.map(flip) };
}

function motionOf(options: Options, stage: Stage, slide: number, left: boolean): CSSProperties {
  const leaving = stage === "out";
  let time = slide * 4;
  let ease = leaving ? "0.32, 0, 0.67, 0" : "0.33, 1, 0.68, 1";
  if (options.Animation === "Smooth") {
    const pace = Math.min(Number(options.AnimationSpeed), 0.99);
    time = (-FRAME / Math.log(1 - pace)) * (leaving ? 1.79 : 6.93);
    ease = leaving ? "0.3, 0.645, 0.65, 0.875" : "0.19, 1, 0.22, 1";
  }
  return {
    "--from": `${(left ? -slide : slide) * K}px`,
    animationDuration: `${Math.round(time)}ms`,
    animationTimingFunction: `cubic-bezier(${ease})`,
  } as CSSProperties;
}

function Row({
  sheet,
  line,
  index,
  count,
  gap,
  stage,
  onEnd,
}: {
  sheet: Sheet;
  line: Line;
  index: number;
  count: number;
  gap: number;
  stage: Stage;
  onEnd: () => void;
}) {
  const { options, face, left, down, step, icons } = sheet;
  const { name, category, text, width } = line;
  const mode = options["Rect-Mode"];
  const y = (down ? -step : step) * (down ? index + 1 : index);
  const slide = width + (icons ? 15 : 0);
  const start = left ? slide - width + (mode === "Left" ? 6 : 3) : -slide - (icons ? 2 : 3);
  const edge = left ? start + width : start;
  const back = left
    ? [mode === "Left" ? 1 : 0, edge + (mode === "Right" ? 4 : 1)]
    : [edge - (mode === "Right" ? 5 : 2), mode === "Right" ? -3 : -1];
  const textX = left ? start - 1 : start + 1 - (mode === "Right" ? 3 : 0);
  const iconX = left ? 2.5 + (mode === "Left" ? 3 : 0) : -17 + (mode === "Right" ? 0 : 2);
  const bars = barsOf(sheet, edge, gap, index === 0, index === count - 1);
  const ink = (kind: Paint, x = 0, top = 0) => inkOf(kind, options, index, name, { x, y: y + top });
  const fade = count > 1 ? 1 - (Number(options.AlphaBlendRange) * index) / (count - 1) : 1;
  const fill = ink("Background", back[0]);
  const round = mode === (left ? "Right" : "Left") ? 0 : Number(options["RoundedBackGround-Radius"]);
  const barRound = Number(options["RoundedRect-Radius"]);
  const moves = options.Animation === "Smooth" ? css.moves : "";

  const bar = ([x, top, w, h, corners = ""]: Bar, key: number) => {
    const [up, low] = [corners.includes("t") ? barRound : 0, corners.includes("b") ? barRound : 0];
    const [west, east] = [h === 1 || mode === "Left", h === 1 || mode === "Right"];
    return (
      <Rect
        key={key}
        {...{ x, y: top, w, h }}
        ink={ink("Rect", x, top)}
        radius={[west ? up : 0, east ? up : 0, east ? low : 0, west ? low : 0]}
      />
    );
  };

  return (
    <div
      className={`${css.row} ${left ? css.fromLeft : css.fromRight} ${moves}`}
      style={{ transform: shift(0, y) }}
    >
      <div
        className={`${css.slide} ${css[stage] ?? ""}`}
        style={motionOf(options, stage, slide, left)}
        onAnimationEnd={onEnd}
      >
        <Rect
          x={back[0]}
          w={back[1] - back[0]}
          h={step}
          ink={typeof fill === "string" ? clear(fill, fade) : fill}
          radius={left ? [0, round, round, 0] : [round, 0, 0, round]}
        />
        <Words
          face={face}
          x={textX}
          y={Number(options.TextY)}
          text={text}
          ink={ink("Text", textX, Number(options.TextY))}
          shadow={Boolean(options.ShadowText)}
        />
        {bars.sliding.map(bar)}
        {icons ? (
          <Glyph
            x={iconX}
            size={12}
            ink={String(ink("Icon"))}
            drop={options.IconShadows ? dropOf(options) : undefined}
          >
            <CategoryIcon category={category} />
          </Glyph>
        ) : null}
      </div>
      {stage === "out" ? null : bars.fixed.map(bar)}
    </div>
  );
}

function merge(entries: readonly Entry[], names: readonly string[]): Entry[] {
  const kept = entries.map(({ name, stage }): Entry => {
    if (!names.includes(name)) return { name, stage: "out" };
    return { name, stage: stage === "out" ? "in" : stage };
  });
  const known = new Set(entries.map(({ name }) => name));
  return [...kept, ...names.filter((name) => !known.has(name)).map((name): Entry => ({ name, stage: "in" }))];
}

function List({ sheet, names, moving }: { sheet: Sheet; names: readonly string[]; moving: boolean }) {
  const [seen, setSeen] = useState(names);
  const [entries, setEntries] = useState<Entry[]>(() => names.map((name) => ({ name, stage: "on" })));
  if (seen.join() !== names.join()) {
    setSeen(names);
    setEntries(merge(entries, names));
  }
  const settle = (name: string) =>
    setEntries((current) =>
      current.flatMap((entry) => {
        if (entry.name !== name) return entry;
        return entry.stage === "out" ? [] : { name, stage: "on" };
      })
    );

  const shown = moving ? entries : names.map((name): Entry => ({ name, stage: "on" }));
  const lines = linesOf(
    shown.map(({ name }) => name),
    sheet.options,
    sheet.face
  );
  return shown.map(({ name, stage }) => {
    const index = lines.findIndex((line) => line.name === name);
    return (
      <Row
        key={name}
        sheet={sheet}
        line={lines[index]}
        index={index}
        count={lines.length}
        gap={index ? lines[index - 1].width - lines[index].width : 0}
        stage={stage}
        onEnd={() => settle(name)}
      />
    );
  });
}

export const arraylist: Draw = ({ options, horizontal, vertical, moving, modules }) => {
  const face = faceOf(options.Font as Font);
  const [left, down] = [horizontal === "Left", vertical === "Down"];
  const step = Number(options.TextHeight) + Number(options.Space) + Number(options.SpaceSeparatedNames);
  const icons = Boolean(options.DisplayIcons);
  const modes = Object.values(PAINTS).map(([mode]) => options[mode]);
  const widest = linesOf(modules, options, face)[0]?.width;
  const reach = widest === undefined ? 20 : widest + (icons ? 15 : 0) + 9;
  const height = modules.length * step;
  const boxed = options["Background-Mode"] !== "Custom" || alphaOf(options.BackgroundColor as Color) > 0.25;
  const [top, bottom] = modules.length ? (down ? [-height - 1, 0] : [0, height]) : [-1, 20];
  return {
    box: left ? [0, top, reach, bottom] : [-reach, top, 0, bottom],
    node: (
      <Layer
        moving={moving}
        turn={modes.includes("Theme") || follows(options)}
        beat={modes.includes("Fade") ? 2 : 0}
        flow={modes.includes("Rainbow") || modes.includes("Gradient")}
        bare={!boxed}
      >
        <List sheet={{ options, face, left, down, step, icons }} names={modules} moving={moving} />
      </Layer>
    ),
  };
};
