import { asset } from "@/lib/asset";
import type { Color, Draw } from "../types";
import { alphaOf, follows, paint } from "./ink";
import { Layer, Rect } from "./parts";
import css from "./Picture.module.css";

const SIZE = 48;

export const image: Draw = ({ options, moving }) => {
  const url = `url(${asset("/media/fdp.svg")})`;
  const place = { w: SIZE, h: SIZE };
  return {
    box: [0, 0, SIZE, SIZE],
    node: (
      <Layer moving={moving} turn={follows(options)}>
        {options.Shadow ? (
          <Rect
            {...place}
            x={Number(options.ShadowXDistance)}
            y={Number(options.ShadowYDistance)}
            className={css.shape}
            ink={paint(options.ShadowColor)}
            style={{ maskImage: url }}
          />
        ) : null}
        <Rect
          {...place}
          className={css.shape}
          style={{ maskImage: url, opacity: alphaOf(options.Color as Color) }}
        >
          <Rect {...place} className={css.picture} style={{ backgroundImage: url }} />
          <Rect {...place} className={css.tint} ink={paint(options.Color, 1)} />
        </Rect>
      </Layer>
    ),
  };
};
