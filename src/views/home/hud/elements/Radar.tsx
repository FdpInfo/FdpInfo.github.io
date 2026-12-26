import type { CSSProperties } from "react";
import { asset } from "@/lib/asset";
import type { Color, Draw, Options } from "../types";
import { K, follows, paint, rainbow, type Ink } from "./ink";
import { Frame, Layer, Rect, area } from "./parts";
import css from "./Radar.module.css";

const TILE = 128;
const CHUNK = 16;
const DIAGONAL = Math.SQRT1_2;
const SCREEN_PX = 1 / 3;

const OTHERS = [
  { x: 7, y: -13, turn: 205, color: "#fff" },
  { x: -15, y: -4, turn: 95, color: "#f00" },
  { x: 14, y: 11, turn: -50, color: "#00f" },
];

function Ground({ size, block }: { size: number; block: number }) {
  const reach = size * DIAGONAL;
  const tile = TILE * block;
  return (
    <i
      className={css.ground}
      style={
        {
          ...area({ x: -reach, y: -reach - tile, w: reach * 2, h: reach * 2 + tile }),
          "--tile": `${tile * K}px`,
          backgroundImage: `url(${asset("/media/hud/map.png")})`,
        } as CSSProperties
      }
    />
  );
}

function Other({ options, block, index }: { options: Options; block: number; index: number }) {
  const { x, y, turn, color } = OTHERS[index];
  const shape = options["Player Shape"];
  const size = Number(options["Player Size"]);
  const reach = Number(options["FOV Size"]) * block;
  const angle = Number(options["FOV Angle"]);
  const [w, h] = shape === "Triangle" ? [size, size * 2] : [size * SCREEN_PX, size * SCREEN_PX];
  const white = `rgb(255 255 255 / ${options.Minimap ? 0.75 : 0.25})`;
  return (
    <Rect
      x={x * block}
      y={y * block}
      w={0}
      h={0}
      className={css.other}
      style={{ animationDelay: `${index * -2.7}s` }}
    >
      <Rect w={0} h={0} style={{ transform: `rotate(${turn}deg)` }}>
        <Rect
          x={-reach}
          y={-reach}
          w={reach * 2}
          h={reach * 2}
          radius={reach}
          ink={`conic-gradient(from ${-angle / 2}deg, ${white} ${angle}deg, transparent 0)`}
        />
        <Rect
          x={-w / 2}
          y={-h / 2}
          w={w}
          h={h}
          radius={shape === "Circle" ? w / 2 : 0}
          ink={options["Use ESP Colors"] ? color : "#fff"}
          className={shape === "Triangle" ? css.arrow : ""}
        />
      </Rect>
    </Rect>
  );
}

export const radar: Draw = ({ options, moving }) => {
  const size = Number(options.Size);
  const block = size / (Number(options["View Distance"]) * CHUNK);
  const line = Number(options["Border Strength"]) * SCREEN_PX;
  const inkAt = (x: number, y: number): Ink =>
    (options.BorderColor as Color).follow ? rainbow(options, { x, y }) : paint(options.BorderColor);
  return {
    box: [0, 0, size, size],
    node: (
      <Layer moving={moving} turn={follows(options)} flow={follows(options)}>
        <Rect
          w={size}
          h={size}
          ink={options.Minimap ? undefined : paint(options.BackgroundColor)}
          style={{ overflow: "hidden" }}
        >
          <Rect x={size / 2} y={size / 2} w={0} h={0} className={css.world}>
            {options.Minimap ? <Ground size={size} block={block} /> : null}
            {OTHERS.map((_, index) => (
              <Other key={index} options={options} block={block} index={index} />
            ))}
          </Rect>
        </Rect>
        <Frame w={size} h={size} line={line} ink={inkAt(0, 0)} />
        <Rect x={(size - line) / 2} w={line} h={size} ink={inkAt(size / 2, 0)} />
        <Rect y={(size - line) / 2} w={size} h={line} ink={inkAt(0, size / 2)} />
      </Layer>
    ),
  };
};
