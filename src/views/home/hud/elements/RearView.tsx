import { asset } from "@/lib/asset";
import type { Draw } from "../types";
import { K } from "./ink";
import { Figure } from "./Model";
import { Layer, Rect } from "./parts";
import css from "./RearView.module.css";

const [WIDTH, HEIGHT] = [200, 120];
const PICTURE = 1600 / 684;
const USUAL = 110;
const CLOSE = 1.7;
const NEAR = 1.9;

function half(fov: number): number {
  return Math.tan((fov * Math.PI) / 360);
}

export const rearView: Draw = ({ options, moving }) => {
  const zoom = Math.max(1, (CLOSE * half(USUAL)) / half(Number(options.Fov)));
  const shape = Number(options["Framebuffer Width"]) / Number(options["Framebuffer Height"]);
  const height = HEIGHT * zoom;
  const width = Math.max(WIDTH, (height * PICTURE * (WIDTH / HEIGHT)) / shape);
  return {
    box: [0, 0, WIDTH + 2, HEIGHT + 2],
    node: (
      <Layer moving={moving}>
        <Rect w={WIDTH + 2} h={HEIGHT + 2} ink="#fff">
          <Rect
            x={1}
            y={1}
            w={WIDTH}
            h={HEIGHT}
            className={css.view}
            style={{
              backgroundImage: `url(${asset("/media/scenes/islands.webp")})`,
              backgroundSize: `${width * K}px ${height * K}px`,
            }}
          >
            {options["Third Person View"] ? (
              <Rect w={WIDTH} h={HEIGHT} className={css.back}>
                <Figure unit={NEAR} />
              </Rect>
            ) : null}
          </Rect>
        </Rect>
      </Layer>
    ),
  };
};
