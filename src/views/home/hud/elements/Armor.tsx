import { Fragment } from "react";
import type { Draw } from "../types";
import css from "./Armor.module.css";
import { PIXEL, SMALL, wide } from "./fonts";
import { ARMOR, Gear, type Piece } from "./gear";
import { Layer, Words } from "./parts";

const STEP = 18;
const ITEM = 16;
const UNDER = { x: -21, y: 14 };

function labelOf({ left, full }: Piece, attributes: unknown, minimal: boolean): string {
  const percent = (left / full) * 100;
  if (attributes === "None") return "";
  if (attributes === "Value") return String(left);
  if (attributes === "All") return `${left}/${full} (${percent.toFixed(0)}%)`;
  return `${percent.toFixed(minimal ? 2 : 0)}%`;
}

function shiftsOf(labels: readonly string[], across: boolean): { x: number; y: number }[] {
  const widths = labels.map((label) => wide(SMALL, label));
  const stairs = Math.max(...widths) > STEP;
  return widths.map((width, index) => {
    if (!across) return { x: 0, y: 0 };
    if (stairs) return { x: UNDER.x, y: UNDER.y + index * SMALL.height };
    return { x: UNDER.x + (ITEM - width) / 2, y: UNDER.y };
  });
}

export const armor: Draw = ({ options, moving }) => {
  const across = options.Alignment === "Horizontal";
  const { Red, Green, Blue, Alpha, Attributes } = options;
  const ink = `rgb(${Red} ${Green} ${Blue} / ${Number(Alpha) / 255})`;
  const limit = Number(options["Alert Durability Threshold"]) / 100;
  const labels = ARMOR.map((piece) => labelOf(piece, Attributes, Boolean(options["Minimal Mode"])));
  const shifts = shiftsOf(labels, across);
  return {
    box: across ? [0, 0, 72, 17] : [0, 0, 18, 72],
    node: (
      <Layer moving={moving} bare>
        {ARMOR.map((piece, index) => {
          const [x, y] = across ? [1 + index * STEP, 0] : [1, index * STEP];
          const label = {
            face: SMALL,
            x: x + shifts[index].x + Number(options["Attributes - PositionX"]),
            y: y + shifts[index].y + 15 + SMALL.height + Number(options["Attributes - PositionY"]),
            text: labels[index],
          };
          return (
            <Fragment key={piece.name}>
              <Gear piece={piece} x={x} y={y} marks={Boolean(options.Enchant)} />
              <Words {...label} ink={ink} shadow />
              {piece.left / piece.full <= limit ? (
                <>
                  <Words {...label} ink="#f00" className={css.low} />
                  <Words face={PIXEL} x={x} y={y} text="⚠" ink="#f00" shadow />
                </>
              ) : null}
            </Fragment>
          );
        })}
      </Layer>
    ),
  };
};
