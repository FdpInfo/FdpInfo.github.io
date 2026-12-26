"use client";

import type { ReactNode } from "react";
import type { Box, Draw, Font, Options } from "../types";
import { useCount } from "./clock";
import { INTER_13, SEMI_35, faceOf, wide, type Face } from "./fonts";
import { follows, hashOf, hue, paint, paintInk, pulse, theme, themeInk } from "./ink";
import { Glyph, Icon, Item, Layer, Rect, Words, type ItemName } from "./parts";

type Effect = { name: string; level: 1 | 2; full: number; color: string; icon: ItemName };
type Live = Effect & { part: number; time: string; title: string };
type Look = { options: Options; face: Face };
type Mode = {
  box: (list: readonly Live[], look: Look) => Box;
  draw: (list: readonly Live[], look: Look) => ReactNode;
};

const EFFECTS: readonly Effect[] = [
  { name: "Speed", level: 2, full: 90, color: "#7cafc6", icon: "speed" },
  { name: "Regeneration", level: 1, full: 45, color: "#cd5cab", icon: "heart" },
  { name: "Fire Resistance", level: 1, full: 180, color: "#e49a3a", icon: "flame" },
];
const ROMAN = ["", "I", "II"];
const ICON = 18;
const PAD = 5;

function liveAt(second: number): Live[] {
  return EFFECTS.map((effect) => {
    const left = effect.full - (second % effect.full);
    return {
      ...effect,
      part: left / effect.full,
      time: `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`,
      title: effect.level > 1 ? `${effect.name} ${ROMAN[effect.level]}` : effect.name,
    };
  });
}

function inkOf(options: Options, index: number, fill = false): string {
  switch (options["Text-ColorMode"]) {
    case "Theme":
      return fill ? theme(index) : themeInk(index);
    case "Fade":
      return pulse(options["Text-Fade"], (index * Number(options["Fade-Distance"])) / 100);
    case "Random":
      return hue(hashOf(EFFECTS[index].name), 0.9, 1);
    case "Rainbow":
      return hue(index / 10, 0.8, 0.8, "var(--beat)");
    default:
      return fill ? paint(options.TextColor) : paintInk(options.TextColor);
  }
}

function lineOf({ name, level, time }: Live): string {
  return `${name} ${ROMAN[level]}§f: §7${time}`;
}

function longestFirst(list: readonly Live[]): Live[] {
  return [...list].sort((a, b) => b.part * b.full - a.part * a.full);
}

function modernWidth(list: readonly Live[]): number {
  return Math.max(80, ...list.map(({ title, time }) => wide(INTER_13, title) + wide(INTER_13, time) + PAD * 3));
}

const MODES: Record<string, Mode> = {
  Classic: {
    box: (list, { face }) => {
      const widest = Math.max(...list.map((effect) => wide(face, lineOf(effect))));
      return [-widest - 2, face.height * (1 - list.length) - 2, 2, face.height];
    },
    draw: (list, { options, face }) =>
      list.map((effect, index) => (
        <Words
          key={effect.name}
          face={face}
          x={-wide(face, lineOf(effect))}
          y={-index * face.height}
          text={lineOf(effect)}
          ink={options.Color ? inkOf(options, index) : effect.color}
          shadow={Boolean(options.Shadow)}
        />
      )),
  },
  FDP: {
    box: () => [0, 0, 120, 30],
    draw: (list, { options, face }) =>
      list.map(({ name, level, part, time, icon }, index) => (
        <Rect key={name} y={-35 * index} w={120} h={30} ink={paint(options["Background-Color"])} shade>
          <Rect w={120 * Math.max(part, 0.02)} h={30} ink={paint(options["Background-Color"], 0.3)} />
          <Item name={icon} x={6} y={1} size={ICON} />
          <Words face={face} x={29} y={4} text={`${name} ${ROMAN[level]}`} ink={inkOf(options, index)} />
          <Words face={SEMI_35} x={29} y={17} text={time} ink={inkOf(options, index)} />
        </Rect>
      )),
  },
  Default: {
    box: (list, { options, face }) => {
      const texts = list.flatMap(({ title, time }) => (options.Name ? [title, time] : [time]));
      const start = options.Icon ? ICON + 3 : 0;
      return [0, 0, start + Math.max(...texts.map((text) => wide(face, text))), 22 * list.length - 2];
    },
    draw: (list, { options, face }) =>
      longestFirst(list).map(({ name, title, time, color, icon }, index) => {
        const look = {
          face,
          x: options.Icon ? ICON + 3 : 0,
          ink: options.Color ? inkOf(options, index) : color,
          shadow: Boolean(options.Shadow),
        };
        return (
          <Rect key={name} y={22 * index} w={0} h={0}>
            {options.Icon ? <Item name={icon} size={ICON} /> : null}
            {options.Name ? <Words {...look} text={title} /> : null}
            <Words {...look} y={9} text={time} />
          </Rect>
        );
      }),
  },
  Modern: {
    box: (list) => [0, 0, modernWidth(list), 19 + 9 * list.length],
    draw: (list, { options }) => {
      const width = modernWidth(list);
      const align = options["Title-Align"];
      const spare = width - wide(INTER_13, "Potions");
      const titleX = align === "Center" ? spare / 2 : align === "Right" ? spare - PAD : PAD;
      return (
        <Rect w={width} h={19 + 9 * list.length} radius={2} ink={paint(options["Background-Color"])}>
          <Words face={INTER_13} x={titleX} y={7} text="Potions" />
          <Glyph x={align === "Right" ? 7 : width - 13} y={6} size={7} ink={inkOf(options, 0)}>
            <Icon name="flask" />
          </Glyph>
          <Rect x={0.5} y={14} w={width - 1} h={1.25} radius={0.6} ink={inkOf(options, 0, true)} />
          {list.map(({ name, title, time, part }, index) => (
            <Rect key={name} x={PAD} y={19 + 9 * index} w={width - PAD * 2} h={7}>
              {options.DurationBar ? (
                <Rect y={5} w={width - PAD * 2} h={1.5} ink="rgb(255 255 255 / 0.24)">
                  <Rect w={(width - PAD * 2) * part} h={1.5} ink={inkOf(options, 0, true)} />
                </Rect>
              ) : null}
              <Words face={INTER_13} y={2} text={title} />
              <Words face={INTER_13} x={width - PAD * 2 - wide(INTER_13, time)} y={2} text={time} />
            </Rect>
          ))}
        </Rect>
      );
    },
  },
};

const BEATS: Record<string, number> = { Fade: 2, Rainbow: 3 };

function Potions({ mode, look, moving }: { mode: Mode; look: Look; moving: boolean }) {
  return mode.draw(liveAt(useCount(moving, 1000)), look);
}

export const effects: Draw = ({ options, moving }) => {
  const mode = MODES[String(options.Mode)];
  const look = { options, face: faceOf(options.Font as Font) };
  const bare = mode === MODES.Classic || mode === MODES.Default;
  const colors = bare && !options.Color ? "" : String(options["Text-ColorMode"]);
  return {
    box: mode.box(liveAt(0), look),
    node: (
      <Layer
        moving={moving}
        turn={colors === "Theme" || follows(options)}
        beat={BEATS[colors] ?? 0}
        bare={bare}
      >
        <Potions mode={mode} look={look} moving={moving} />
      </Layer>
    ),
  };
};
