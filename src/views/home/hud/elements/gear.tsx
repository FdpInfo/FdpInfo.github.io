import { Fragment } from "react";
import { SMALL, wide } from "./fonts";
import css from "./gear.module.css";
import { Item, Rect, Words, type ItemName } from "./parts";

type Mark = readonly [letter: string, level: number];

export type Piece = { name: ItemName; full: number; left: number; marks: readonly Mark[] };

const STURDY: readonly Mark[] = [
  ["P", 4],
  ["U", 3],
];

export const ARMOR: readonly Piece[] = [
  { name: "helmet", full: 363, left: 356, marks: STURDY },
  { name: "chestplate", full: 528, left: 412, marks: [...STURDY, ["T", 2]] },
  { name: "leggings", full: 495, left: 262, marks: STURDY },
  { name: "boots", full: 429, left: 103, marks: STURDY },
];

export const SWORD: Piece = {
  name: "sword",
  full: 1561,
  left: 1405,
  marks: [
    ["S", 5],
    ["K", 2],
    ["U", 3],
  ],
};

const TINY = 0.64;
const ROW = 4;
const LEVELS = ["", css.one, css.two, css.three, css.four, css.five];

function Marks({ x, y, marks }: { x: number; y: number; marks: readonly Mark[] }) {
  return marks.map(([letter, level], index) => {
    const look = { face: SMALL, scale: TINY, y: y + index * ROW };
    return (
      <Fragment key={letter}>
        <Words {...look} x={x} text={letter} className={css.mark} />
        <Words
          {...look}
          x={x + wide(SMALL, letter) * TINY}
          text={String(level)}
          ink={level === 4 ? "#a00" : "#fff"}
          className={`${css.mark} ${LEVELS[level]}`}
        />
      </Fragment>
    );
  });
}

export function Gear({ piece, x, y, marks }: { piece: Piece; x: number; y: number; marks?: boolean }) {
  const { name, full, left } = piece;
  const part = left / full;
  const green = Math.round(part * 255);
  return (
    <>
      <Item name={name} x={x} y={y} />
      <Rect x={x + 2} y={y + 13} w={13} h={2} ink="#000">
        <Rect w={Math.round(13 * part)} h={1} ink={`rgb(${255 - green} ${green} 0)`} />
      </Rect>
      {marks ? <Marks x={x} y={y} marks={piece.marks} /> : null}
    </>
  );
}
