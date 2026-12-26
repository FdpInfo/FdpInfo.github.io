"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import type { Box, Options } from "../types";
import { useAwake, useEvery } from "./clock";
import { BIG, PIXEL, SEMI_35, SEMI_40, SMALL, wide } from "./fonts";
import { ARMOR, Gear, SWORD } from "./gear";
import { K, dark, paint, theme, themeInk } from "./ink";
import { Body, Frame, Head, Item, Rect, Words, shift } from "./parts";
import css from "./targetStyles.module.css";

export type Fighter = { name: string; health: number; hit?: string; healing: boolean; tint?: string };

type Look = { options: Options; back: string; bar: string; ink: string; moving: boolean };
type Style = { box: (name: string) => Box; draw: (fighter: Fighter, look: Look) => ReactNode };
type FillProps = {
  part: number;
  x?: number;
  y?: number;
  w: number;
  h: number;
  ink?: string;
  radius?: number;
  style?: CSSProperties;
  children?: ReactNode;
};

export const FULL = 20;
const PING = 24;
const HURT_TICKS = 10;
const DIGITS = "0123456789".split("").join("\n");
const GAPS = Array.from({ length: 10 }, (_, index) => 45 + index * 7);

const [LOW, HALF, HIGH] = [
  [108, 0, 0],
  [255, 51, 0],
  [0, 255, 0],
];

function percent(health: number): number {
  return health / FULL;
}

export function healthColor(health: number): string {
  const part = percent(health);
  const [from, to] = part < 0.5 ? [LOW, HALF] : [HALF, HIGH];
  const share = part < 0.5 ? part * 2 : part * 2 - 1;
  const mixed = from.map((value, index) => (value + (to[index] - value) * share) / 0.7);
  return `rgb(${mixed.map((value) => Math.min(255, Math.round(value))).join(" ")})`;
}

function Fill({ part, x, y, w, h, radius, style, ...rest }: FillProps) {
  return (
    <Rect {...{ x, y, w, h, radius }} style={{ overflow: "hidden" }}>
      <Rect
        {...{ w, h, radius }}
        {...rest}
        className={css.fill}
        style={{ ...style, transform: shift(w * (part - 1), 0) }}
      />
    </Rect>
  );
}

function HurtTime({ hurt, moving }: { hurt: boolean; moving: boolean }) {
  const [left, setLeft] = useState(hurt ? HURT_TICKS : 0);
  useEvery(useAwake(moving) && left > 0, 100, () => setLeft(left - 2));
  return <Words face={SEMI_40} x={51} y={18} text={`HurtTime : ${left}`} shadow />;
}

function Rolling({ x, y, text }: { x: number; y: number; text: string }) {
  const { height } = BIG;
  let at = 0;
  return [...text.padStart(5, "0")].map((letter, index) => {
    const left = x + at;
    at += letter === "." ? 4 : 11;
    if (letter === "." || (!index && letter === "0")) {
      if (letter === "0") at = 0;
      return letter === "." ? <Words key={index} face={BIG} x={left} y={y} text="." /> : null;
    }
    return (
      <Rect key={index} x={left} y={y} w={11} h={height} style={{ overflow: "hidden" }}>
        <Rect
          w={11}
          h={height * 10}
          className={css.digits}
          style={{ transform: shift(0, -Number(letter) * height), lineHeight: `${height * K}px` }}
        >
          <Words face={BIG} text={DIGITS} className={css.column} />
        </Rect>
      </Rect>
    );
  });
}

function Signal({ x, y }: { x: number; y: number }) {
  return [2, 3.5, 5, 6.5, 8].map((h, index) => (
    <Rect key={h} x={x + index * 2} y={y + 8 - h} w={1.4} h={h} ink="#3be35b" />
  ));
}

const cardWide = (name: string) => Math.max(118, 38 + wide(PIXEL, name));
const crossWide = (name: string) => Math.max(wide(SEMI_40, name), wide(SEMI_40, "HurtTime : 0"));
const exhibitionWide = (name: string) => Math.max(126, 47 + wide(SMALL, name));
const fdpWide = (name: string) => 60 + wide(SEMI_40, name) * 1.6;
const fluxWide = (name: string) => Math.max(70, 38 + wide(SEMI_40, name));
const bounceWide = (name: string) => Math.max(118, 40 + wide(SEMI_40, name));
const chillWide = (name: string) => Math.max(120, 45 + wide(SEMI_40, name));
const slowlyWide = (name: string) => 42 + Math.max(60, wide(PIXEL, name), wide(PIXEL, "20.0 ❤"));
const ultimateWide = (name: string) =>
  Math.max(90, 36 + wide(PIXEL, `[${name}]`), 38 + wide(PIXEL, `${FULL} ❤/${FULL} ❤`));
const modernWide = (name: string) =>
  Math.round(Math.max(70, Math.floor(wide(SEMI_35, name) * 1.1)) + wide(SEMI_35, "Name: ") * 1.1 + 7);
const glassWide = (name: string) => Math.max(165, wide(SEMI_35, name) + 122);

export const STYLES: Record<string, Style> = {
  Classic: {
    box: (name) => [2, -1, cardWide(name) - 3, 42],
    draw: ({ name, health, hit, tint }, { back, bar, ink }) => (
      <>
        <Rect x={2} y={-1} w={cardWide(name) - 5} h={43} ink={back} />
        <Rect x={36} y={32.5} w={75} h={6.5} ink={dark(bar, 0.3)} />
        <Fill x={36} y={32.5} w={75} h={6.5} part={percent(health)} ink={bar} />
        <Words face={PIXEL} x={36} y={4} text={name} shadow />
        <Words face={PIXEL} x={36} y={16.5} text={`${health.toFixed(1)} ❤`} ink={ink} scale={1.5} shadow />
        <Body x={10.5} y={3.8} unit={1.07} tint={tint} hit={hit} />
      </>
    ),
  },
  CrossSine: {
    box: (name) => [0, 0, 70 + crossWide(name), 42],
    draw: ({ name, health, hit, tint }, { back, bar, moving }) => (
      <>
        <Rect w={70 + crossWide(name)} h={42} radius={4} ink={back} />
        <Fill
          x={50}
          y={32}
          w={10 + crossWide(name)}
          h={5}
          part={(2 + (8 + crossWide(name)) * percent(health)) / (10 + crossWide(name))}
          radius={1}
          ink={`linear-gradient(to right, rgb(0 0 0 / 0.333), transparent), ${bar}`}
          style={{ filter: "brightness(1.2)" }}
        />
        <Words face={SEMI_40} x={51} y={5} text={name} shadow />
        <HurtTime key={hit} hurt={Boolean(hit)} moving={moving} />
        <Head x={5} y={4} size={35} radius={8} tint={tint} hit={hit} />
      </>
    ),
  },
  Exhibition: {
    box: (name) => [0, 0, exhibitionWide(name), 45],
    draw: ({ name, health, hit, tint }) => {
      const width = exhibitionWide(name);
      const color = healthColor(health);
      return (
        <>
          {[
            [3.5, "#000"],
            [3, "#323232"],
            [2.5, "#1a1a1a"],
            [0.5, "#323232"],
            [0, "#121212"],
          ].map(([out, ink]) => (
            <Rect
              key={out}
              x={-out}
              y={-Number(out)}
              w={width + Number(out) * 2}
              h={45 + Number(out) * 2}
              ink={String(ink)}
            />
          ))}
          <Rect x={2.5} y={2.5} w={40} h={40} ink="#3b3b3b" />
          <Rect x={3} y={3} w={39} h={39} ink="#131313" />
          <Body x={14.8} y={11.2} unit={0.9} tint={tint} hit={hit} />
          <Words face={SMALL} x={46} y={5} text={name} />
          <Rect x={45} y={14} w={70} h={4} ink={dark(color, 0.3)} />
          <Rect x={45} y={14} w={70 * percent(health)} h={4} ink={color} />
          {GAPS.map((x) => (
            <Frame key={x} x={x + 0.25} y={14.25} w={6.5} h={3.5} line={0.5} ink="#000" />
          ))}
          <Words face={SMALL} x={45} y={21} text={`HP:${Math.floor(health)} | Dist:2`} />
          {[...ARMOR, SWORD].map((piece, index) => (
            <Gear key={piece.name} piece={piece} x={45 + index * 16} y={28} marks />
          ))}
        </>
      );
    },
  },
  FDP: {
    box: (name) => [0, 0, fdpWide(name), 47],
    draw: ({ name, health, hit, tint }) => (
      <>
        <Rect w={fdpWide(name)} h={47} ink="rgb(0 0 0 / 0.47)" shade />
        <Rect key={hit} x={5} y={5} w={35} h={35} className={hit ? css.squeeze : ""}>
          <Head size={35} tint={tint} hit={hit} />
        </Rect>
        <Words face={SEMI_40} x={58.5} y={12} text={name} scale={1.5} />
        <Words face={SEMI_40} x={56} y={25} text={`Health ${Math.round(health)}`} />
      </>
    ),
  },
  Flux: {
    box: (name) => [0, 0, fluxWide(name), 34],
    draw: ({ name, health, tint }) => {
      const width = fluxWide(name) - 4;
      return (
        <>
          <Rect w={width + 4} h={34} ink="#282828" />
          <Rect x={2} y={22} w={width} h={2} ink="#000" />
          <Rect x={2} y={28} w={width} h={2} ink="#4d80ff" />
          <Rect x={2} y={22} w={width * percent(health)} h={2} ink="#00e054" />
          <Words face={SEMI_40} x={22} y={3} text={name} />
          <Words face={SEMI_35} x={22} y={15} text={`Health: ${health.toFixed(2)}`} scale={0.7} />
          <Head x={2} y={2} size={16} tint={tint} />
        </>
      );
    },
  },
  LiquidBounce: {
    box: () => [0, 0, 116, 40],
    draw: ({ name, health, healing, tint }) => {
      const part = percent(health);
      const color = `rgb(${Math.floor(255 * (1 - part))} ${Math.floor(255 * part)} 0)`;
      const bar = { x: 3, y: 34, w: bounceWide(name) - 6, h: 2 };
      return (
        <>
          <Rect x={-0.5} y={-0.5} w={bounceWide(name) + 1} h={41} radius={3.5} ink="#000" />
          <Rect
            {...bar}
            w={bar.w * part}
            ink={healing ? "#2cc990" : color}
            style={{ zIndex: healing ? 0 : 1 }}
          />
          <Fill {...bar} part={part} ink={healing ? color : "#fcb941"} />
          <Words face={SEMI_40} x={36} y={5} text={name} />
          <Words face={SEMI_35} x={36} y={15} text="Distance: 2.84" />
          <Words face={SEMI_35} x={36} y={24} text={`Ping: ${PING}`} />
          <Head x={4} y={4} size={28} tint={tint} />
        </>
      );
    },
  },
  Chill: {
    box: (name) => [0, 0, chillWide(name), 48],
    draw: ({ name, health, tint }, { back, bar }) => {
      const width = chillWide(name);
      return (
        <>
          <Rect w={width} h={48} radius={7} ink={back} />
          <Head x={4} y={4} size={30} radius={7} tint={tint} />
          <Words face={SEMI_40} x={38} y={6} text={name} />
          <Rolling x={38} y={17} text={health.toFixed(2)} />
          <Rect
            x={4}
            y={38}
            w={width - 8}
            h={6}
            radius={3}
            ink={dark(bar, 0.5)}
            style={{ overflow: "hidden" }}
          >
            <Fill w={width - 8} h={6} part={percent(health)} radius={3} ink={bar} />
          </Rect>
        </>
      );
    },
  },
  Remix: {
    box: () => [0, 0, 146, 49],
    draw: ({ name, health, tint }, { bar }) => {
      const time = `${PING}ms`;
      return (
        <>
          <Rect w={146} h={49} ink="#191919" />
          <Rect x={1} y={1} w={144} h={47} ink="#232323" />
          <Rect x={4} y={40} w={138} h={5} ink="#7c0000" />
          <Fill x={4} y={40} w={138} h={5} part={percent(health)} ink={bar} />
          <Rect x={4} y={4} w={34} h={34} ink="#969696" />
          <Head x={5} y={5} size={32} tint={tint} />
          <Rect x={40} y={36} w={101.5} h={2} ink="#00f" />
          {ARMOR.map((piece, index) => (
            <Rect key={piece.name} x={40 + index * 20} y={16} w={18} h={18} ink="#191919">
              <Rect x={1} y={1} w={16} h={16} ink="#5f5f5f" />
              <Item name={piece.name} x={1} y={1} />
            </Rect>
          ))}
          <Words face={PIXEL} x={41} y={5} text={name} shadow />
          <Signal x={132} y={18} />
          <Words face={PIXEL} x={142 - wide(PIXEL, time) / 2} y={28} text={time} scale={0.5} shadow />
        </>
      );
    },
  },
  Slowly: {
    box: (name) => [0, 0, slowlyWide(name), 36],
    draw: ({ name, health, tint }, { back, bar, ink }) => {
      const width = slowlyWide(name);
      const text = `${health.toFixed(1)} ❤`;
      return (
        <>
          <Rect w={width} h={36} ink={back} />
          <Fill y={32} w={width} h={4} part={percent(health)} ink={bar} />
          <Head x={1} y={1} size={30} tint={tint} />
          <Words face={PIXEL} x={33} y={2} text={name} shadow />
          <Words face={PIXEL} x={width - 1 - wide(PIXEL, text)} y={22} text={text} ink={ink} shadow />
        </>
      );
    },
  },
  J3Ultimate: {
    box: (name) => [0, 0, ultimateWide(name), 36],
    draw: ({ name, health }) => (
      <>
        <Words face={PIXEL} x={36} y={3} text={`[${name}]`} shadow />
        <Words face={PIXEL} x={38} y={12} text={`${Math.floor(health)} §4❤§r/${FULL} §4❤`} shadow />
      </>
    ),
  },
  Modern: {
    box: (name) => [0, 0, 50 + modernWide(name), 50],
    draw: ({ name, health, hit, tint }) => {
      const added = modernWide(name);
      const width = added - Math.round(wide(SEMI_35, "20") * 1.15) - 16;
      const number = String(Math.round(health));
      const label = 1.1 * wide(SEMI_35, "Name: ");
      return (
        <>
          <Rect w={50 + added} h={50} radius={7} ink="rgb(0 0 0 / 0.51)" />
          <Head x={7} y={7} size={35} radius={8} tint={tint} hit={hit} />
          <Words face={SEMI_35} x={49.5} y={15.4} text="Name:" scale={1.1} />
          <Words face={SEMI_35} x={49.5 + label} y={15.4} text={name} ink={themeInk()} scale={1.1} />
          <Rect x={50} y={31} w={width} h={8} radius={3} ink="#141414" />
          <Fill x={50} y={31} w={width} h={8} part={percent(health)} radius={4} ink={theme()}>
            <i className={css.gloss} />
          </Fill>
          <Words
            face={SEMI_35}
            x={Math.round((38 + added - wide(SEMI_35, String(Math.round(health * 1.15)))) / 1.15) * 1.15}
            y={28.75}
            text={number}
            ink={themeInk()}
            scale={1.15}
          />
        </>
      );
    },
  },
  LiquidGlass: {
    box: (name) => [0, 0, glassWide(name), 52],
    draw: ({ name, health, tint }, { options }) => {
      const width = glassWide(name);
      const [edge, glass] = [paint(options["Glass Border"]), paint(options["Glass Tint"])];
      const text = `${Math.round(health)} HP`;
      const track = { x: 53, y: 32, w: width - 65, h: 8 };
      return (
        <>
          {options["Glass Shader"] ? (
            <Rect
              w={width}
              h={52}
              radius={13}
              className={css.glass}
              style={
                {
                  "--blur": `${Number(options["Glass Blur"]) * 2}px`,
                  "--edge": edge,
                  "--glass": glass,
                  "--depth": Number(options["Glass Shadow"]),
                } as CSSProperties
              }
            />
          ) : (
            <>
              <Rect w={width} h={52} radius={13} ink={edge} />
              <Rect x={1} y={1} w={width - 2} h={50} radius={12} ink={glass} />
              <Rect x={3} y={2} w={width - 6} h={21} radius={10} ink="rgb(255 255 255 / 0.094)" />
            </>
          )}
          <Rect x={12} y={2} w={width * 0.68 - 12} h={1} radius={0.5} ink="rgb(255 255 255 / 0.65)" />
          <Rect x={7} y={7} w={38} h={38} radius={9} ink="rgb(195 244 255 / 0.32)" />
          <Head x={10} y={10} size={32} tint={tint} />
          <Words face={SEMI_35} x={53} y={13} text={name} />
          <Words face={SEMI_35} x={width - 11 - wide(SEMI_35, text)} y={13} text={text} ink="#acf8eb" />
          <Rect {...track} radius={4} ink="rgb(0 12 29 / 0.57)" />
          <Fill {...track} part={percent(health)} radius={4} ink="rgb(255 194 164 / 0.76)" />
          <Rect {...track} w={track.w * percent(health)} radius={4} ink="rgb(89 228 205 / 0.89)" />
          <Rect x={55} y={33} w={width - 69} h={2} radius={1} ink="rgb(255 255 255 / 0.27)" />
        </>
      );
    },
  },
};
