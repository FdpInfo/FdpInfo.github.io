import { CategoryIcon } from "@/gui/icons";
import type { Category } from "@/lib/client-data";
import type { Draw, Font, Options } from "../types";
import { INTER_13, faceOf, wide } from "./fonts";
import { dark, follows, paint, paintInk, theme, themeBack, themeInk } from "./ink";
import { Glyph, Icon, Layer, Rect, Words, type Stroke } from "./parts";

const BINDS = [
  ["ClickGUI", "[RSHIFT]"],
  ["Flight", "[F]"],
  ["Jesus", "[J]"],
  ["KillAura", "[G]"],
  ["Scaffold", "[V]"],
] as const;

const SIGNS: Record<string, Stroke> = {
  B: "moon",
  C: "keyboard",
  E: "flask",
  F: "compass",
  G: "info",
  J: "toggle",
  N: "target",
  Q: "signal",
  S: "comet",
  X: "chart",
};
const PEOPLE: Record<string, Category> = { W: "player", Y: "visual" };
const SIGN = 6.5;

function Sign({ letter, x, y, ink }: { letter: string; x: number; y: number; ink: string }) {
  const [sign, person] = [SIGNS[letter], PEOPLE[letter]];
  if (!sign && !person) return <Words face={INTER_13} x={x} y={y} text={letter} ink={ink} />;
  return (
    <Glyph x={x} y={y - 1.5} size={7} ink={ink}>
      {sign ? <Icon name={sign} /> : <CategoryIcon category={person} />}
    </Glyph>
  );
}

function inkOf(options: Options, name: string, fill = false): string {
  const custom = options[`${name}Color`];
  if (options[`${name}ColorMode`] === "Custom") return fill ? paint(custom) : paintInk(custom);
  if (name === "Icon" || name === "Bar") return inkOf(options, "Text", fill);
  return fill ? theme() : themeInk();
}

export const hotKeys: Draw = ({ options, moving }) => {
  const pad = Number(options.Padding);
  const title = String(options.Title);
  const bar = 9 + pad * 2;
  const step = INTER_13.height + pad;
  const height = bar + 3 + BINDS.length * step + 2.5;
  const width = Math.max(
    wide(faceOf(options.Font as Font), title) + pad * 2,
    ...BINDS.map(([name, key]) => wide(INTER_13, name) + wide(INTER_13, key) + pad * 3),
    Number(options["Min-Width"])
  );
  const custom = options["Background-Mode"] === "Custom";
  return {
    box: [0, 0, width, height],
    node: (
      <Layer moving={moving} turn={Object.values(options).includes("Theme") || follows(options)}>
        <Rect
          w={width}
          h={height}
          radius={Number(options["Rounded-Radius"]) / 2}
          ink={custom ? paint(options.BackgroundColor) : themeBack()}
        >
          <Words face={INTER_13} x={(width - wide(INTER_13, title)) / 2} y={pad} text={title} shadow />
          {options.Icon
            ? [...String(options.IconText)].map((letter, index) => (
                <Sign
                  key={index}
                  letter={letter}
                  x={width - 10 - pad + index * SIGN}
                  y={pad + 1.5}
                  ink={inkOf(options, "Icon")}
                />
              ))
            : null}
          <Rect
            x={0.5}
            y={bar}
            w={width - 1}
            h={1.25}
            radius={0.6}
            ink={dark(inkOf(options, "Bar", true), 0.4)}
          />
          {BINDS.map(([name, key], index) => {
            const y = bar + 5 + index * step;
            return (
              <Rect key={name} y={y} w={0} h={0}>
                <Words face={INTER_13} x={pad} text={name} ink={inkOf(options, "ModuleName")} shadow />
                <Words
                  face={INTER_13}
                  x={width - wide(INTER_13, key) - pad}
                  text={key}
                  ink={inkOf(options, "Keys")}
                  shadow
                />
              </Rect>
            );
          })}
        </Rect>
      </Layer>
    ),
  };
};
