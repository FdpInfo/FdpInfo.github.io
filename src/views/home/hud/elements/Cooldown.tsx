import type { Draw } from "../types";
import css from "./Cooldown.module.css";
import { Layer, Rect } from "./parts";

const PLACE = { w: 50, h: 3 };

export const cooldown: Draw = ({ moving }) => ({
  box: [-25, 0, 25, 3],
  node: (
    <Layer moving={moving}>
      <Rect {...PLACE} x={-25} ink="rgb(0 0 0 / 0.59)">
        <Rect {...PLACE} ink="rgb(0 111 255 / 0.78)" className={css.charge} />
      </Rect>
    </Layer>
  ),
});
