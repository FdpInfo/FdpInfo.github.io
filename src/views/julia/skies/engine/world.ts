import { RAD, around, hash, lerp, noise, smooth } from "./math";

export const TILES = [
  "grass",
  "side",
  "dirt",
  "stone",
  "sand",
  "gravel",
  "snow",
  "water",
  "log",
  "rings",
  "leaves",
  "needles",
  "planks",
  "roof",
  "cobble",
  "window",
  "doorTop",
  "doorLow",
  "tuft",
  "poppy",
  "daisy",
  "torch",
  "bark",
  "pole",
  "lamp",
] as const;

export type Tile = (typeof TILES)[number];
export type Spot = [x: number, y: number, z: number];
export type Tree = { x: number; z: number; kind: "oak" | "spruce"; tall: number };

export const RADIUS = 144;
export const NEAR = 48;

const WATER = 3;
const HOUSE = { x: 14, z: -25, y: 10 };
const LAKES = [
  { x: -56, z: -12, wide: 42, deep: 27 },
  { x: -10, z: -72, wide: 30, deep: 15 },
];
const TRAIL: [number, number][] = [
  [14, -21],
  [13, -17],
  [8, -14],
  [6, -10],
  [2, -7],
  [1, -3],
];
const TREES: Tree[] = [
  { x: -8, z: -7, kind: "oak", tall: 6 },
  { x: -14, z: -14, kind: "spruce", tall: 9 },
  { x: 16, z: -6, kind: "oak", tall: 5 },
  { x: 25, z: -29, kind: "oak", tall: 5 },
  { x: 5, z: -31, kind: "spruce", tall: 10 },
  { x: 24, z: -37, kind: "spruce", tall: 14 },
  { x: -16, z: 9, kind: "spruce", tall: 12 },
  { x: -22, z: 7, kind: "spruce", tall: 9 },
  { x: 15, z: 9, kind: "oak", tall: 5 },
  { x: -7, z: 12, kind: "spruce", tall: 13 },
  { x: 1, z: 15, kind: "spruce", tall: 15 },
  { x: 8, z: 13, kind: "oak", tall: 6 },
];
const LAMPS: [number, number][] = [
  [7, -19],
  [10, -11],
];

const bearing = (x: number, z: number) => Math.atan2(x, -z) / RAD;
const lakeAt = (x: number, z: number) =>
  Math.min(...LAKES.map((lake) => Math.hypot((x - lake.x) / lake.wide, (z - lake.z) / lake.deep)));
const houseAt = (x: number, z: number) => Math.hypot((x - HOUSE.x) / 7, (z - HOUSE.z) / 6.2);

function trailAt(x: number, z: number): number {
  let least = Infinity;
  for (let i = 1; i < TRAIL.length; i++) {
    const [[ax, az], [bx, bz]] = [TRAIL[i - 1], TRAIL[i]];
    const [dx, dz] = [bx - ax, bz - az];
    const part = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    least = Math.min(least, Math.hypot(x - ax - dx * part, z - az - dz * part));
  }
  return least;
}

function heightOf(x: number, z: number): number {
  const far = Math.hypot(x, z);
  const broad = noise(x, z, 57, 1);
  const rough = noise(x, z, 21, 2);
  const fine = noise(x, z, 7, 3);
  const open = 1 - smooth(60, 96, Math.abs(around(bearing(x, z) + 22)));
  const valley = 5 + broad * 4 + rough * 2.5;
  const hills = lerp(26 + broad * 30 + rough * 9, 13.6 + broad * 2.6 + rough * 1.8, open);
  let height = lerp(valley, hills, smooth(64, 128, far));
  height = lerp(height, 11.6 + fine * 0.8, 1 - smooth(4.5, 17, far + (rough - 0.5) * 7));
  height = lerp(height, HOUSE.y + 0.5, 1 - smooth(1, 2.1, houseAt(x, z) + (rough - 0.5) * 0.7));
  return Math.floor(lerp(0.5, height, smooth(0.82, 1.24, lakeAt(x, z) + (fine - 0.5) * 0.16)));
}

export function* createWorld() {
  const side = RADIUS * 2 + 16;
  const known = new Int16Array(side * side).fill(-1);
  const blocks = new Map<number, Tile>();
  const plants: { spot: Spot; tile: Tile }[] = [];
  const posts: Spot[] = [];
  const lamps: Spot[] = [];

  const height = (x: number, z: number) => {
    const at = (x + side / 2) * side + z + side / 2;
    if (known[at] < 0) known[at] = Math.max(WATER, heightOf(x, z));
    return known[at];
  };
  const key = (x: number, y: number, z: number) => (((x + 512) << 10) | (z + 512)) * 128 + y;
  const spot = (value: number): Spot => {
    const flat = Math.floor(value / 128);
    return [(flat >> 10) - 512, value % 128, (flat & 1023) - 512];
  };
  const put = (x: number, y: number, z: number, tile: Tile) => blocks.set(key(x, y, z), tile);
  const leaf = (x: number, y: number, z: number, tile: Tile) => {
    const at = key(x, y, z);
    if (!blocks.has(at)) blocks.set(at, tile);
  };

  const top = (x: number, z: number): Tile => {
    const level = height(x, z);
    const lake = level <= WATER + 1 ? lakeAt(x, z) : 9;
    if (level === WATER && lake < 1.35) return lake < 1.06 ? "water" : "sand";
    if (level === WATER + 1 && lake < 1.42) return "sand";
    if (level > 33 + noise(x, z, 9, 4) * 9) return "snow";
    if (level > 26 + noise(x, z, 6, 5) * 9) return "stone";
    if (x * x + z * z > 900) return "grass";
    return trailAt(x, z) < 0.95 && hash(x, z, 6) < 0.93 ? "gravel" : "grass";
  };

  const plant = ({ x, z, kind, tall }: Tree) => {
    const base = height(x, z);
    const trunk = kind === "oak" ? tall : tall - 4;
    for (let y = 1; y <= trunk; y++) put(x, base + y, z, kind === "oak" ? "log" : "bark");
    if (kind === "oak") {
      const low = tall > 6 ? -4 : -2;
      for (let y = low; y <= 1; y++) {
        const wide = y >= 0 ? 1 : tall > 6 && y > low ? 3 : 2;
        for (let i = -wide; i <= wide; i++) {
          for (let j = -wide; j <= wide; j++) {
            const round = Math.abs(i) + Math.abs(j) > wide * 2 - (wide === 3 ? 2 : 1);
            if (round && (y === 1 || wide === 3 || hash(x + i * 7, z + j * 5, y + 9) < 0.5)) continue;
            leaf(x + i, base + tall + y, z + j, "leaves");
          }
        }
      }
      return;
    }
    leaf(x, base + tall, z, "needles");
    let wide = 0;
    let most = 1;
    for (let y = tall - 1; y > 2; y--) {
      for (let i = -wide; i <= wide; i++) {
        for (let j = -wide; j <= wide; j++) {
          if (!wide || Math.abs(i) < wide || Math.abs(j) < wide) leaf(x + i, base + y, z + j, "needles");
        }
      }
      if (wide >= most) {
        wide = most > 1 ? 1 : 0;
        most = Math.min(3, most + 1);
      } else wide++;
    }
  };

  const house = () => {
    const { x, y, z } = HOUSE;
    const [wide, deep] = [3, 2];
    for (let i = -wide; i <= wide; i++) {
      for (let j = -deep; j <= deep; j++) {
        const [edge, end] = [Math.abs(i) === wide, Math.abs(j) === deep];
        if (!edge && !end) continue;
        for (let up = 1; up <= 3; up++) {
          put(x + i, y + up, z + j, edge && end ? "log" : up === 1 ? "cobble" : "planks");
        }
      }
      if (Math.abs(i) < wide) continue;
      for (let up = 1; up <= deep; up++) {
        for (let j = up - deep; j <= deep - up; j++) put(x + i, y + 3 + up, z + j, "planks");
      }
    }
    for (let i = -wide - 1; i <= wide + 1; i++) {
      for (let up = 0; up <= deep + 1; up++) {
        for (const way of [-1, 1]) put(x + i, y + 3 + up, z + way * (deep + 1 - up), "roof");
      }
    }
    for (const i of [-2, 2]) put(x + i, y + 2, z + deep, "window");
    for (const i of [-wide, wide]) {
      put(x + i, y + 2, z, "window");
      put(x + i, y + 4, z, "window");
    }
    put(x, y + 1, z + deep, "doorLow");
    put(x, y + 2, z + deep, "doorTop");
    for (let up = 4; up <= 8; up++) put(x + 2, y + up, z - 1, "cobble");
    for (const i of [-1, 1]) {
      plants.push({ spot: [x + i, y + 2, z + deep + 1], tile: "torch" });
      lamps.push([x + i, y + 2, z + deep + 1]);
    }
  };

  const wood = (i: number, trees: Tree[]) => {
    for (let j = -20; j <= 20; j++) {
      const x = Math.round((i + hash(i, j, 11) * 0.8) * 6);
      const z = Math.round((j + hash(i, j, 12) * 0.8) * 6);
      const far = Math.hypot(x, z);
      if (far < 27 || far > 124 || houseAt(x, z) < 2 || trailAt(x, z) < 4) continue;
      if (lakeAt(x, z) < 1.45 || Math.abs(around(bearing(x, z) + 77)) < 13) continue;
      const thick = noise(x, z, 34, 13) + (far > 60 ? 0.12 : 0);
      if (hash(i, j, 14) > smooth(0.42, 0.78, thick) * 0.9) continue;
      if (top(x, z) === "stone" && hash(i, j, 15) < 0.7) continue;
      const oak = far < 62 && hash(i, j, 16) < 0.5;
      const size = Math.floor(hash(i, j, 17) * (oak ? 3 : 7));
      trees.push({ x, z, kind: oak ? "oak" : "spruce", tall: (oak ? 4 : 7) + size });
    }
  };

  const meadow = () => {
    for (let x = -16; x <= 16; x++) {
      for (let z = -16; z <= 16; z++) {
        const far = Math.hypot(x, z);
        const luck = hash(x, z, 21);
        if (far < 4.6 || far > 16 || luck < 0.78 || top(x, z) !== "grass") continue;
        const tile = luck > 0.978 ? "poppy" : luck > 0.955 ? "daisy" : "tuft";
        if (!blocks.has(key(x, height(x, z) + 1, z))) plants.push({ spot: [x, height(x, z) + 1, z], tile });
      }
    }
  };

  house();
  yield;
  for (const [x, z] of LAMPS) {
    posts.push([x, height(x, z) + 1, z]);
    lamps.push([x, height(x, z) + 3, z]);
  }
  const trees: Tree[] = [...TREES];
  for (let i = -20; i <= 20; i++) {
    wood(i, trees);
    if (i % 4 === 0) yield;
  }
  trees.filter(({ x, z }) => Math.hypot(x, z) < NEAR).forEach(plant);
  yield;
  meadow();

  return {
    eye: height(0, 0) + 2.62,
    distant: trees.filter(({ x, z }) => Math.hypot(x, z) >= NEAR),
    lamps,
    posts,
    blocks,
    plants,
    height,
    top,
    key,
    spot,
  };
}

export type World = ReturnType<typeof createWorld> extends Generator<void, infer Made> ? Made : never;
