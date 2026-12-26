"use client";

import { CategoryIcon } from "@/gui/icons";
import type { Category } from "@/lib/client-data";
import type { Color, Draw, Font, Options } from "../types";
import { useCount } from "./clock";
import { faceOf, wide, type Face } from "./fonts";
import { follows, paint, rainbow, type Ink } from "./ink";
import { Frame, Glyph, Layer, Rect, Words, dropOf, shift } from "./parts";
import css from "./TabGUI.module.css";

type Look = {
  options: Options;
  face: Face;
  right: boolean;
  icons: boolean;
  width: number;
  row: number;
};

const TABS: readonly (readonly [name: string, category: Category])[] = [
  ["Combat", "combat"],
  ["Player", "player"],
  ["Movement", "movement"],
  ["Visual", "visual"],
  ["Client", "client"],
  ["Other", "other"],
  ["Exploit", "exploit"],
];

const MENUS: Partial<Record<Category, readonly string[]>> = {
  combat: ["AutoClicker", "Backtrack", "Criticals", "KillAura", "Velocity"],
  movement: ["Flight", "LongJump", "NoSlow", "Speed", "Sprint", "Step"],
  visual: ["ESP", "FireFlies", "Fullbright", "JumpCircle", "SmoothCamera", "Tracers"],
};

const WALK: readonly (readonly [tab: number, item?: number])[] = [
  [0],
  [0],
  [0, 0],
  [0, 1],
  [0, 2],
  [0, 3],
  [0],
  [1],
  [2],
  [2, 0],
  [2, 1],
  [2, 2],
  [2, 3],
  [2],
  [3],
  [3, 0],
  [3, 1],
  [3, 2],
  [3, 3],
  [3],
  [4],
  [5],
  [6],
];

const START = 2;
const COLUMN = 17;
const SLIDE = 4;
const SCREEN_PX = 1 / 3;

function inkOf(options: Options, name: string, x: number, y: number): Ink {
  return (options[name] as Color).follow ? rainbow(options, { x, y }) : paint(options[name]);
}

function cased(options: Options, text: string): string {
  return options.UpperCase ? text.toUpperCase() : text;
}

type EdgeProps = { options: Options; x: number; y?: number; w: number; h: number };

function Edge({ options, x, y = 0, w, h }: EdgeProps) {
  if (!options.Border) return null;
  return (
    <Frame
      {...{ x, y, w, h }}
      line={Number(options["Border-Strength"]) * SCREEN_PX}
      radius={Number(options["Rounded-Radius"])}
      ink={inkOf(options, "BorderColor", x, y)}
    />
  );
}

function Menu({
  look,
  names,
  item,
  top,
  modules,
}: {
  look: Look;
  names: readonly string[];
  item: number;
  top: number;
  modules: readonly string[];
}) {
  const { options, face, right, width, row } = look;
  const w = Math.max(...names.map((name) => wide(face, cased(options, name)))) + 6;
  const x = right ? -w - 1 : width + SLIDE;
  const place = { x, y: top, w, h: names.length * row };
  return (
    <>
      <Rect
        {...place}
        radius={Number(options["Rounded-Radius"])}
        ink={paint(options.BackgroundColor)}
        style={{ overflow: "hidden" }}
      >
        <Rect y={item * row} w={w} h={row} ink={inkOf(options, "RectangleColor", x, top + item * row)} />
        {names.map((name, index) => (
          <Words
            key={name}
            face={face}
            x={3}
            y={1 + index * row + Number(options["TextPosition-Y"])}
            text={cased(options, name)}
            ink={modules.includes(name) ? "#fff" : "#cdcdcd"}
            shadow={Boolean(options.TextShadow)}
          />
        ))}
      </Rect>
      <Edge options={options} {...place} />
    </>
  );
}

function Tabs({ look, modules, moving }: { look: Look; modules: readonly string[]; moving: boolean }) {
  const { options, face, right, icons, width, row } = look;
  const [chosen, item] = WALK[useCount(moving, 1100) % WALK.length];
  const radius = Number(options["Rounded-Radius"]);
  const [outer, inner] = [radius, icons ? 0 : radius];
  const height = TABS.length * row;
  const columnX = right ? width : START - COLUMN;
  const columnW = right ? COLUMN - START : COLUMN;
  const shadow = Boolean(options.TextShadow);
  const names = item === undefined ? undefined : MENUS[TABS[chosen][1]];
  const bright = options.UseRectangleColorForChosenIconColor
    ? paint(options.RectangleColor, 1)
    : paint(options.IconChosenCategoryColor);
  const left = icons && !right ? columnX : START;
  const end = icons && right ? columnX + columnW : width;

  return (
    <>
      <Rect
        x={START}
        w={width - START}
        h={height}
        radius={right ? [outer, inner, inner, outer] : [inner, outer, outer, inner]}
        ink={paint(options.BackgroundColor)}
        style={{ overflow: "hidden" }}
      >
        <Rect
          y={chosen * row}
          w={width}
          h={row}
          ink={inkOf(options, "RectangleColor", START, chosen * row)}
        />
      </Rect>
      {icons ? (
        <Rect
          x={columnX}
          w={columnW}
          h={height}
          radius={right ? [0, radius, radius, 0] : [radius, 0, 0, radius]}
          ink={paint(options.IconRectColor)}
        />
      ) : null}
      {TABS.map(([name, category], index) => {
        const y = 1 + index * row;
        const text = cased(options, name);
        const slide = index === chosen && options.TextFade ? SLIDE : 0;
        const open = Boolean(names) && index === chosen;
        const look = { face, shadow, ink: index === chosen ? "#fff" : "#d2d2d2" };
        return (
          <Rect key={name} y={y} w={0} h={0}>
            <Rect
              x={right ? width - wide(face, text) - 3 : 5}
              w={0}
              h={0}
              className={css.name}
              style={{ transform: shift(right ? -slide : slide, 0) }}
            >
              <Words {...look} y={Number(options["TextPosition-Y"])} text={text} />
            </Rect>
            {options.Arrows ? (
              <Words {...look} ink="#fff" x={right ? 3 : width - 6} y={2} text={open === right ? ">" : "<"} />
            ) : null}
            {icons ? (
              <Glyph
                x={columnX + (right ? 1 : 2)}
                y={-1}
                size={12}
                ink={index === chosen ? bright : paint(options.IconNonChosenCategoryColor)}
                drop={options.IconShadows ? dropOf(options) : undefined}
              >
                <CategoryIcon category={category} />
              </Glyph>
            ) : null}
          </Rect>
        );
      })}
      <Edge options={options} x={left} w={end - left} h={height} />
      {names ? (
        <Menu look={look} names={names} item={item!} top={chosen * row} modules={modules} />
      ) : null}
    </>
  );
}

export const tabGui: Draw = ({ options, horizontal, moving, modules }) => {
  const face = faceOf(options.Font as Font);
  const right = horizontal === "Right";
  const icons = Boolean(options.DisplayIcons);
  const row = Number(options.TabHeight);
  const width = Math.max(wide(face, "Movement"), Number(options.Width)) + (options.Arrows ? 4 : 0);
  const low = icons && !right ? START - COLUMN : START;
  const high = icons && right ? width + COLUMN - START : width;
  return {
    box: [low, 0, high, TABS.length * row],
    node: (
      <Layer moving={moving} turn={follows(options)} flow={follows(options)}>
        <Tabs look={{ options, face, right, icons, width, row }} modules={modules} moving={moving} />
      </Layer>
    ),
  };
};
