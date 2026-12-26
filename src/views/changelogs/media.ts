import { anchor } from "@/lib/anchors";
import type { ProductKey } from "@/lib/products";

export type Media = {
  file: string;
  clip?: boolean;
  width: number;
  height: number;
  play?: string;
};

type Shown = [version: string, group: string, media: Media];

export const DEMOS: Partial<
  Record<ProductKey, { src: string; poster: string; width: number; height: number }>
> = {
  julia: { src: "/media/julia/demo.mp4", poster: "/media/julia/demo.webp", width: 960, height: 540 },
  zavz: { src: "/media/zavz/demo.mp4", poster: "/media/zavz/demo.webp", width: 1200, height: 804 },
};

const clip = { clip: true, width: 480, height: 270 };
const screen = { width: 1088, height: 960 };

const SHOWN: Partial<Record<ProductKey, Shown[]>> = {
  julia: [
    ["b2", "Sky and air", { file: "/media/julia/skies", ...clip, play: "/julia/#skies" }],
    ["b2", "Weapons and hands", { file: "/media/julia/weapons", ...clip }],
    ["b2", "Movement and combat", { file: "/media/julia/movement", ...clip }],
    ["b2", "HUD", { file: "/media/julia/hud", width: 1280, height: 720 }],
    ["b2", "Menu", { file: "/media/julia/menu", width: 1040, height: 585 }],
  ],
  zavz: [
    ["v1.0.0", "FDPClient Inject", { file: "/media/zavz/watch", ...screen }],
    ["v1.0.0", "Choosing the .jar", { file: "/media/zavz/projects", ...screen, play: "/zavz/#install" }],
  ],
};

export function mediaOf(product: ProductKey): Map<string, Media> {
  return new Map(
    (SHOWN[product] ?? []).map(([version, group, media]) => [anchor(version, group), media])
  );
}
