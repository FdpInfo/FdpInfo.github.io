import type { Draw, Font } from "../types";
import { faceOf, wide } from "./fonts";
import { follows, paint, paintInk } from "./ink";
import { Frame, Item, Layer, Rect, Words, type ItemName } from "./parts";

const WIDTH = 174;
const HEIGHT = 66;
const PAD = 6;
const STEP = 18;
const NAME = "Inventory";

const SLOTS: readonly (readonly [name: ItemName, count?: number] | null)[][] = [
  [["pickaxe"], ["bow"], ["arrow", 64], null, ["goldApple", 8], ["apple", 5], ["bread", 12], null, ["pearl", 16]],
  [["wool", 64], ["wool", 37], ["planks", 48], ["stone", 64], null, ["sand", 23], ["grass", 32], ["obsidian", 4], null],
  [["redPotion"], ["bluePotion"], ["bluePotion"], null, ["gem", 7], ["iron", 21], ["gold", 13], null, ["boots"]],
];

export const inventory: Draw = ({ options, moving }) => {
  const face = faceOf(options.Font as Font);
  const title = String(options.Title);
  const top = title === "None" ? 0 : -PAD - 9;
  const spare = WIDTH - wide(face, NAME);
  const titles: Record<string, number> = { Center: spare / 2, Left: PAD, Right: spare - PAD };
  const line = paint(options.BorderColor);
  return {
    box: [0, top, WIDTH, HEIGHT],
    node: (
      <Layer moving={moving} turn={follows(options)}>
        <Rect
          y={top}
          w={WIDTH}
          h={HEIGHT - top}
          radius={Number(options["Rounded-Radius"])}
          ink={paint(options.BackgroundColor)}
        />
        {options.Border ? (
          <>
            <Frame y={top} w={WIDTH} h={HEIGHT - top} line={1} ink={line} />
            <Rect w={WIDTH} h={1} ink={line} />
          </>
        ) : null}
        {title === "None" ? null : (
          <Words face={face} x={titles[title]} y={-9} text={NAME} ink={paintInk(options.TitleColor)} />
        )}
        {SLOTS.map((row, line) =>
          row.map((slot, column) => {
            if (!slot) return null;
            const [name, count] = slot;
            const text = String(count);
            const [x, y] = [PAD + column * STEP, PAD + line * STEP];
            return (
              <Rect key={`${line}${column}`} x={x} y={y} w={16} h={16}>
                <Item name={name} />
                {count ? <Words face={face} x={17 - wide(face, text)} y={9} text={text} shadow /> : null}
              </Rect>
            );
          })
        )}
      </Layer>
    ),
  };
};
