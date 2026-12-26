"use client";

import type { CSSProperties, ReactNode } from "react";
import { asset } from "@/lib/asset";
import type { Layer, Skin } from "@/lib/skin";
import styles from "./Player.module.css";

type Trio = readonly [number, number, number];

type Part = {
  name: Layer;
  size: Trio;
  at: Trio;
  skin: readonly [number, number];
  outer: readonly [number, number];
  grow: number;
};

const TEXTURE = 64;

export const DEFAULT_SKIN: Skin = {
  url: asset("/media/skin.png"),
  slim: false,
  layers: ["head"],
};

function parts(slim: boolean): Part[] {
  const arm = slim ? 3 : 4;
  return [
    { name: "head", size: [8, 8, 8], at: [4, 0, 0], skin: [0, 0], outer: [32, 0], grow: 0.5 },
    { name: "body", size: [8, 12, 4], at: [4, 8, 0], skin: [16, 16], outer: [16, 32], grow: 0.25 },
    { name: "rightArm", size: [arm, 12, 4], at: [4 - arm, 8, 0], skin: [40, 16], outer: [40, 32], grow: 0.25 },
    { name: "leftArm", size: [arm, 12, 4], at: [12, 8, 0], skin: [32, 48], outer: [48, 48], grow: 0.25 },
    { name: "rightLeg", size: [4, 12, 4], at: [4, 20, 0], skin: [0, 16], outer: [0, 32], grow: 0.25 },
    { name: "leftLeg", size: [4, 12, 4], at: [8, 20, 0], skin: [16, 48], outer: [0, 48], grow: 0.25 },
  ];
}

function sides([w, h, d]: Trio, [u, v]: readonly [number, number]) {
  return {
    front: [u + d, v + d, w, h],
    back: [u + d + w + d, v + d, w, h],
    left: [u, v + d, d, h],
    right: [u + d + w, v + d, d, h],
    top: [u + d, v, w, d],
    bottom: [u + d + w, v, w, d],
  };
}

function Faces({ size, from, grow }: { size: Trio; from: readonly [number, number]; grow?: number }) {
  return Object.entries(sides(size, from)).map(([side, [x, y, width, height]]) => (
    <i
      key={side}
      data-side={side}
      data-outer={grow ? "" : undefined}
      style={
        {
          "--g": grow ?? 0,
          backgroundSize: `${(TEXTURE / width) * 100}% ${(TEXTURE / height) * 100}%`,
          backgroundPosition: `${(x / (TEXTURE - width)) * 100}% ${(y / (TEXTURE - height)) * 100}%`,
        } as CSSProperties
      }
    />
  ));
}

function Box({ part, skin, children }: { part: Part; skin: Skin; children?: ReactNode }) {
  const { name, size, at, grow } = part;
  const [w, h, d] = size;
  const [x, y, z] = at;
  return (
    <div
      className={`${styles.box} ${styles[name]}`}
      style={{ "--w": w, "--h": h, "--d": d, "--x": x, "--y": y, "--z": z } as CSSProperties}
    >
      <Faces size={size} from={part.skin} />
      {skin.layers.includes(name) ? <Faces size={size} from={part.outer} grow={grow} /> : null}
      {children}
    </div>
  );
}

export function Player({ cape, skin }: { cape: string; skin: Skin }) {
  return (
    <div className={styles.player} style={{ "--skin": `url(${skin.url})` } as CSSProperties}>
      {parts(skin.slim).map((part) => (
        <Box key={part.name} part={part} skin={skin}>
          {part.name === "head" ? (
            <span className={`${styles.hat} hat`}>
              {Array.from({ length: 8 }, (_, index) => (
                <i key={index} style={{ "--n": index } as CSSProperties} />
              ))}
            </span>
          ) : null}
        </Box>
      ))}
      <div className={styles.cape}>
        <i style={{ backgroundImage: `url(${asset(`/media/capes/${cape}.webp`)})` }} />
        <i style={{ backgroundImage: `url(${asset(`/media/capes/${cape}.webp`)})` }} />
      </div>
      <span className={styles.shadow} />
    </div>
  );
}
