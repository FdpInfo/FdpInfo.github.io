"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { displayName } from "@/gui/live";
import type { Box, Draw, Options } from "../types";
import { useAwake, useEvery } from "./clock";
import { LINE, PIXEL, SEMI_35, TITLE, wide } from "./fonts";
import { follows, paint, pulse, theme } from "./ink";
import css from "./Notifications.module.css";
import { Glyph, Icon, Layer, Rect, Words, shift, type Stroke } from "./parts";

type Kind = "SUCCESS" | "ERROR" | "INFO";
type Note = {
  id: number;
  title: string;
  content: string;
  kind: Kind;
  time: number;
  count: number;
  born: number;
};
type Look = { icon: Stroke; bar: string; frame: string; fill: string; head: string; label: string };
type Pair = [from: string, to: string];
type Mode = "ZAVZ" | "CLASSIC" | "IDE";

const HEIGHT = 30;
const SWITCH = 500;
const LIFE = 1000;
const TICK = 200;
const MOST = 8;

const EXAMPLE: Note = {
  id: 0,
  title: "Notification",
  content: "This is an example notification.",
  kind: "INFO",
  time: 1500,
  count: 1,
  born: 0,
};

const KINDS: Record<Kind, Look> = {
  SUCCESS: {
    icon: "check",
    bar: "#60e066",
    frame: "#436843",
    fill: "#374e37",
    head: "#0a8e02",
    label: "IDE Success:",
  },
  ERROR: {
    icon: "cross",
    bar: "#ff2f3a",
    frame: "#73454b",
    fill: "#593d41",
    head: "#f9826c",
    label: "IDE Error:",
  },
  INFO: {
    icon: "letter",
    bar: "#6a6adc",
    frame: "#465e73",
    fill: "#3d4857",
    head: "#779193",
    label: "IDE Information:",
  },
};

const BOXES: Record<Mode, Box> = {
  ZAVZ: [-185, -HEIGHT, 0, 0],
  CLASSIC: [-135, -HEIGHT, 0, 0],
  IDE: [-180, -HEIGHT, 0, 0],
};

function counted(text: string, count: number): string {
  return count > 1 ? `${text}  ×${count}` : text;
}

type ZavzProps = { note: Note; colors: Pair; back: string; left: string };

function Zavz({ note, colors: [from, to], back, left }: ZavzProps) {
  const title = counted(note.title, note.count);
  const width = Math.max(100, wide(TITLE, title) + 40, wide(LINE, note.content) + 70);
  const stripe = { backgroundImage: `linear-gradient(to right, ${from}, ${to})` };
  return (
    <Rect x={-width} w={width} h={HEIGHT}>
      <Rect x={1} w={width - 1} h={HEIGHT} ink={back} shade />
      <Rect
        x={2.7}
        y={1.7}
        w={26.6}
        h={26.6}
        radius={13.3}
        ink={`conic-gradient(${from}, ${to}, ${from})`}
        className={css.ring}
      />
      <Rect x={3.4} y={2.4} w={25.2} h={25.2} radius={12.6} ink="#fff" />
      <Glyph x={8} y={7} size={16} ink="#000">
        <Icon name={KINDS[note.kind].icon} width={3.6} />
      </Glyph>
      <Words face={TITLE} x={34} y={4} text={title} />
      <Words face={LINE} x={34} y={17} text={`${note.content}  (${left}s)`} />
      {note.id ? <Rect x={1} y={HEIGHT} w={width - 1} h={2} ink={stripe} className={css.grow} /> : null}
    </Rect>
  );
}

function Classic({ note, back }: { note: Note; back: string }) {
  const title = counted(note.title, note.count);
  const width = Math.max(100, Math.max(wide(SEMI_35, title), wide(SEMI_35, note.content)) + 12);
  return (
    <Rect x={-width} w={width} h={HEIGHT} ink={back} shade>
      <Rect
        y={HEIGHT - 2}
        w={width}
        h={2}
        ink={KINDS[note.kind].bar}
        className={note.id ? css.shrink : ""}
      />
      <Words face={SEMI_35} x={4} y={4} text={title} />
      <Words face={SEMI_35} x={4} y={17} text={note.content} />
    </Rect>
  );
}

function Ide({ note }: { note: Note }) {
  const { icon, frame, fill, head, label } = KINDS[note.kind];
  const content = counted(note.content, note.count);
  const length = Math.max(wide(PIXEL, content), wide(PIXEL, KINDS.INFO.label)) + 10;
  return (
    <Rect x={-length - 18} w={length + 18} h={HEIGHT} ink={frame}>
      <Rect x={1} y={1} w={length + 16} h={HEIGHT - 2} ink={fill} />
      <Rect x={7} y={2} w={7} h={7} radius={3.5} ink={head} />
      <Glyph x={8} y={3} size={5} ink={fill}>
        <Icon name={icon} width={4.4} />
      </Glyph>
      <Words face={PIXEL} x={17} y={2} text={label} ink={head} shadow />
      <Words face={PIXEL} x={17} y={15} text={content} shadow />
    </Rect>
  );
}

function Card({
  note,
  slot,
  options,
  moving,
  onEnd,
}: {
  note: Note;
  slot: number;
  options: Options;
  moving: boolean;
  onEnd?: () => void;
}) {
  const [age, setAge] = useState(0);
  const [count, setCount] = useState(note.count);
  const life = note.time + 2 * SWITCH;
  const real = note.id > 0;
  if (count !== note.count) {
    setCount(note.count);
    setAge(0);
  }
  useEvery(useAwake(moving) && real, TICK, () => setAge((current) => current + TICK));

  const mode = options.Mode as Mode;
  const back = options["Background-Color"] ? paint(options.Background) : "rgb(0 0 0 / 0.59)";
  const wave = (slot * Number(options["Fade-Distance"])) / 100;
  const colors: Pair =
    options["Color-Mode"] === "Theme"
      ? [theme(slot), theme(slot)]
      : options["Color-Mode"] === "Fade"
        ? [pulse(options["Fade-Color-1"], wave), pulse(options["Fade-Color-2"], wave)]
        : [paint(options["Custom-Color-1"]), paint(options["Custom-Color-2"])];
  const left = ((note.time / 1000) * (1 - Math.min(1, age / life))).toFixed(1);
  const cards: Record<Mode, ReactNode> = {
    ZAVZ: <Zavz note={note} colors={colors} back={back} left={left} />,
    CLASSIC: <Classic note={note} back={back} />,
    IDE: <Ide note={note} />,
  };
  const times = { "--life": `${life}ms`, "--stay": `${life - SWITCH}ms` } as CSSProperties;
  const springs = mode === "ZAVZ";

  return (
    <div
      className={`${css.slot} ${springs ? css.springs : ""}`}
      style={{ transform: shift(0, -(slot + 1) * HEIGHT), ...times }}
    >
      <div className={real && springs ? css.enter : undefined}>
        <div
          key={note.count}
          className={real ? (springs ? css.leave : css.hold) : undefined}
          onAnimationEnd={({ animationName }) => {
            if (animationName.includes("leave")) onEnd?.();
          }}
        >
          {cards[mode]}
        </div>
      </div>
    </div>
  );
}

function add(notes: readonly Note[], note: Note): Note[] {
  const same = notes.find(
    ({ content, kind, born, time }) =>
      content === note.content && kind === note.kind && note.born - born < time + SWITCH
  );
  if (!same) return [...notes, note].slice(-MOST);
  return notes.map((other) => (other === same ? { ...same, count: same.count + 1, born: note.born } : other));
}

let ids = 0;

function noteOf(name: string, on: boolean): Note {
  const title = displayName(name);
  return {
    id: ++ids,
    title,
    content: `${on ? "Enabled" : "Disabled"} ${title}`,
    kind: on ? "SUCCESS" : "ERROR",
    time: LIFE,
    count: 1,
    born: performance.now(),
  };
}

function Stack({ options, names, moving }: { options: Options; names: readonly string[]; moving: boolean }) {
  const [notes, setNotes] = useState<readonly Note[]>([]);
  const before = useRef(names);
  useEffect(() => {
    const old = before.current;
    before.current = names;
    if (!moving) return setNotes([]);
    const fresh = [
      ...names.filter((name) => !old.includes(name)).map((name) => noteOf(name, true)),
      ...old.filter((name) => !names.includes(name)).map((name) => noteOf(name, false)),
    ];
    if (fresh.length) setNotes((current) => fresh.slice(-MOST).reduce(add, current));
  }, [names, moving]);

  return [...notes, EXAMPLE].map((note, slot) => (
    <Card
      key={note.id}
      note={note}
      slot={slot}
      options={options}
      moving={moving}
      onEnd={() => setNotes((current) => current.filter(({ id }) => id !== note.id))}
    />
  ));
}

export const notifications: Draw = ({ options, moving, modules }) => {
  const mode = options["Color-Mode"];
  return {
    box: BOXES[options.Mode as Mode],
    node: (
      <Layer moving={moving} turn={mode === "Theme" || follows(options)} beat={mode === "Fade" ? 2 : 0}>
        <Stack options={options} names={modules} moving={moving} />
      </Layer>
    ),
  };
};
