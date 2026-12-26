import { clamp, hash } from "./math";
import { NEAR, RADIUS, TILES, createWorld, type Spot, type Tile, type Tree } from "./world";

export const SECTORS = 24;
export const UNIT = 16;

export type Mesh = {
  places: Int16Array;
  looks: Uint8Array;
  order: Uint32Array;
  starts: number[];
};

type Corner = [x: number, y: number, z: number, u: number, v: number];
type Box = { x: number; y: number; z: number; wide: number; high: number };
type Span = { from: number; to: number; near: number; far: number };

const SIDES: { way: Spot; corners: Corner[] }[] = [
  { way: [1, 0, 0], corners: [[1, 0, 1, 0, 1], [1, 0, 0, 1, 1], [1, 1, 0, 1, 0], [1, 1, 1, 0, 0]] },
  { way: [-1, 0, 0], corners: [[0, 0, 0, 0, 1], [0, 0, 1, 1, 1], [0, 1, 1, 1, 0], [0, 1, 0, 0, 0]] },
  { way: [0, 1, 0], corners: [[0, 1, 1, 0, 1], [1, 1, 1, 1, 1], [1, 1, 0, 1, 0], [0, 1, 0, 0, 0]] },
  { way: [0, -1, 0], corners: [[0, 0, 0, 0, 1], [1, 0, 0, 1, 1], [1, 0, 1, 1, 0], [0, 0, 1, 0, 0]] },
  { way: [0, 0, 1], corners: [[0, 0, 1, 0, 1], [1, 0, 1, 1, 1], [1, 1, 1, 1, 0], [0, 1, 1, 0, 0]] },
  { way: [0, 0, -1], corners: [[1, 0, 0, 0, 1], [0, 0, 0, 1, 1], [0, 1, 0, 1, 0], [1, 1, 0, 0, 0]] },
];
const QUAD = [0, 1, 2, 0, 2, 3];
const UP = 2;
const SHADE = [0.5, 0.68, 0.84, 1];
const DETAIL = 38;
const GLOW = 9;
const FEET = 3;
const BINS = 1440;
const TURN = Math.PI * 2;
const LEAFY = new Set<Tile>(["leaves", "needles"]);

function spanOf(x: number, z: number, size: number): Span {
  const middle = Math.atan2(x + size / 2, -(z + size / 2));
  let [least, last, near, far] = [0, 0, Infinity, 0];
  for (let corner = 0; corner < 4; corner++) {
    const i = x + (corner & 1) * size;
    const j = z + (corner >> 1) * size;
    let away = Math.atan2(i, -j) - middle;
    if (away > Math.PI) away -= TURN;
    if (away < -Math.PI) away += TURN;
    least = Math.min(least, away);
    last = Math.max(last, away);
    const long = Math.sqrt(i * i + j * j);
    near = Math.min(near, long);
    far = Math.max(far, long);
  }
  return { from: ((middle + least) / TURN + 1) * BINS, to: ((middle + last) / TURN + 1) * BINS, near, far };
}

function createHorizon() {
  const most = new Float32Array(BINS).fill(-Infinity);
  return {
    sees({ from, to, near, far }: Span, rise: number) {
      const slope = rise / (rise > 0 ? near : far);
      for (let at = Math.floor(from); at <= to; at++) if (most[at % BINS] <= slope) return true;
      return false;
    },
    hide({ from, to, near, far }: Span, rise: number) {
      const slope = rise / (rise > 0 ? far : near);
      for (let at = Math.ceil(from); at + 1 <= to; at++) most[at % BINS] = Math.max(most[at % BINS], slope);
    },
  };
}

export function* buildMesh(): Generator<void, Mesh> {
  const world = yield* createWorld();
  const { eye, height, top, blocks, lamps, posts, distant } = world;
  const buckets = Array.from({ length: SECTORS + 1 }, () => [] as number[]);
  const number = Object.fromEntries(TILES.map((tile, i) => [tile, i])) as Record<Tile, number>;
  const horizon = createHorizon();

  const block = (x: number, y: number, z: number) => blocks.get(world.key(x, y, z));
  const dark = (x: number, y: number, z: number) => (y <= height(x, z) || block(x, y, z) ? 1 : 0);
  const glow = (x: number, y: number, z: number, way: Spot) => {
    let sum = 0;
    for (const lamp of lamps) {
      const [i, j, k] = [lamp[0] + 0.5 - x, lamp[1] + 0.5 - y, lamp[2] + 0.5 - z];
      const long = Math.hypot(i, j, k);
      if (long > GLOW) continue;
      const facing = Math.max(0, (i * way[0] + j * way[1] + k * way[2]) / Math.max(long, 0.5));
      sum += (1 - long / GLOW) ** 2 * (0.25 + facing);
    }
    return Math.min(1, sum);
  };
  const faces = ([i, j, k]: Spot, { x, y, z, wide, high }: Box) => {
    if (i) return i > 0 ? x + wide < 0.5 : x > 0.5;
    if (k) return k > 0 ? z + wide < 0.5 : z > 0.5;
    return j > 0 ? y + high < eye : y > eye;
  };
  const bucket = (x: number, z: number) => {
    const turn = Math.atan2(x, -z) / TURN + 1;
    return buckets[Math.hypot(x, z) < FEET ? SECTORS : Math.floor(turn * SECTORS) % SECTORS];
  };

  const emit = (side: number, box: Box, tile: Tile, detail: boolean) => {
    const { way, corners } = SIDES[side];
    const { x, y, z, wide, high } = box;
    const into = bucket(x + wide / 2 - 0.5, z + wide / 2 - 0.5);
    const [s, t] = way[0] ? [1, 2] : way[1] ? [0, 2] : [0, 1];
    for (const corner of corners) {
      const [px, py, pz] = [x + corner[0] * wide, y + corner[1] * high, z + corner[2] * wide];
      let shade = 3;
      if (detail) {
        const a: Spot = [x + way[0], y + way[1], z + way[2]];
        const b: Spot = [...a];
        const c: Spot = [...a];
        c[s] = a[s] += corner[s] * 2 - 1;
        c[t] = b[t] += corner[t] * 2 - 1;
        const [first, second] = [dark(...a), dark(...b)];
        shade = first && second ? 0 : 3 - first - second - dark(...c);
      }
      into.push(
        (px - 0.5) * UNIT,
        (py - eye) * UNIT,
        (pz - 0.5) * UNIT,
        number[tile] + side * 32,
        corner[3] * 255,
        corner[4] * 255,
        SHADE[shade] * 255,
        detail ? glow(px, py, pz, way) * 255 : 0
      );
    }
  };

  const wrap = (box: Box, tile: Tile) =>
    SIDES.forEach(({ way }, side) => faces(way, box) && emit(side, box, tile, false));

  const column = (x: number, z: number, wide: number) => {
    const level = height(x, z);
    const rise = level + 1 - eye;
    const span = spanOf(x - 0.5, z - 0.5, wide);
    if (!horizon.sees(span, rise)) return;
    horizon.hide(span, rise);
    const cover = top(x, z);
    const detail = wide === 1 && span.near < DETAIL;
    const wet = cover === "water";
    if (rise < 0) emit(UP, { x, y: wet ? level - 0.125 : level, z, wide, high: 1 }, cover, detail && !wet);
    SIDES.forEach(({ way }, side) => {
      if (way[1] || !faces(way, { x, y: level, z, wide, high: 1 })) return;
      const [i, j] = [x + way[0] * wide, z + way[2] * wide];
      const lowest = height(i, j) - (top(i, j) === "water" ? 1 : 0);
      for (let y = level; y > lowest; y--) {
        const first = cover === "grass" ? "side" : cover;
        const deep = y < level - 3 || cover === "stone" || cover === "snow" ? "stone" : cover === "sand" ? "sand" : "dirt";
        emit(side, { x, y, z, wide, high: 1 }, y === level ? first : deep, detail);
      }
    });
  };

  const far = ({ x, z, kind, tall }: Tree) => {
    const base = height(x, z) + 1;
    if (!horizon.sees(spanOf(x - 2.5, z - 2.5, 5), base + tall - eye)) return;
    if (kind === "oak") {
      wrap({ x, y: base, z, wide: 1, high: tall - 2 }, "log");
      wrap({ x: x - 2, y: base + tall - 3, z: z - 2, wide: 5, high: 2 }, "leaves");
      return wrap({ x: x - 1, y: base + tall - 1, z: z - 1, wide: 3, high: 2 }, "leaves");
    }
    wrap({ x, y: base, z, wide: 1, high: 2 }, "bark");
    wrap({ x, y: base + tall - 1, z, wide: 1, high: 1 }, "needles");
    const step = Math.max(2, Math.round((tall - 2) / 3));
    for (let y = tall - 1, wide = 1; y > 1; y -= step, wide = Math.min(3, wide + 1)) {
      const high = Math.min(step, y - 1);
      const brim = Math.max(1, high >> 1);
      wrap({ x: x - wide, y: base + y - high, z: z - wide, wide: wide * 2 + 1, high: brim }, "needles");
      if (high > brim) {
        wrap({ x: x - wide + 1, y: base + y - high + brim, z: z - wide + 1, wide: wide * 2 - 1, high: high - brim }, "needles");
      }
    }
  };

  const cells: { x: number; z: number; wide: number }[][] = Array.from({ length: RADIUS + 1 }, () => []);
  const spread = (reach: number, wide: number, inner: number) => {
    for (let x = -reach; x < reach; x += wide) {
      for (let z = -reach; z < reach; z += wide) {
        if (x >= -inner && x < inner && z >= -inner && z < inner) continue;
        const long = Math.hypot(x + wide / 2, z + wide / 2);
        if (long < RADIUS) cells[Math.floor(long)].push({ x, z, wide });
      }
    }
  };
  spread(NEAR, 1, 0);
  yield;
  spread(RADIUS, 2, NEAR);
  yield;
  const woods = [...distant].sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z));
  for (const [long, ring] of cells.entries()) {
    while (woods.length && Math.hypot(woods[0].x, woods[0].z) < long + 3) far(woods.shift()!);
    for (const { x, z, wide } of ring) column(x, z, wide);
    if (long % 2) yield;
  }

  let count = 0;
  for (const [key, tile] of blocks) {
    const [x, y, z] = world.spot(key);
    const long = Math.hypot(x, z);
    const box = { x, y, z, wide: 1, high: 1 };
    SIDES.forEach(({ way }, side) => {
      if (!faces(way, box)) return;
      const [i, j, k] = [x + way[0], y + way[1], z + way[2]];
      if (j <= height(i, k)) return;
      const next = block(i, j, k);
      const inner = LEAFY.has(tile) && (way[1] || long > 24 || hash(i * 3 + side, k + j * 5, 31) < 0.35);
      if (next && (!LEAFY.has(next) || inner)) return;
      const cut = way[1] && (tile === "log" || tile === "bark") ? "rings" : tile;
      emit(side, box, cut, long < DETAIL);
    });
    if (++count % 400 === 0) yield;
  }

  for (const [x, y, z] of posts) {
    wrap({ x: x + 0.375, y, z: z + 0.375, wide: 0.25, high: 2 }, "pole");
    wrap({ x: x + 0.22, y: y + 2, z: z + 0.22, wide: 0.56, high: 0.56 }, "lamp");
  }
  for (const { spot: [x, y, z], tile } of world.plants) {
    const into = bucket(x, z);
    const light = tile === "torch" ? 1 : glow(x + 0.5, y + 0.3, z + 0.5, [0, 1, 0]);
    const slim = tile === "torch" ? 0 : 0.1;
    for (const flip of [false, true]) {
      const [from, to] = [slim, 1 - slim];
      for (const [end, up] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        const across = end ? to : from;
        into.push(
          (x + across - 0.5) * UNIT,
          (y + up - eye) * UNIT,
          (z + (flip ? 1 - across : across) - 0.5) * UNIT,
          number[tile] + UP * 32,
          end * 255,
          (1 - up) * 255,
          (up ? 0.96 : 0.7) * 255,
          clamp(light, 0, 1) * 255
        );
      }
    }
  }
  yield;

  const total = buckets.reduce((sum, { length }) => sum + length, 0) / 2;
  const places = new Int16Array(total);
  const looks = new Uint8Array(total);
  const order = new Uint32Array((total / 16) * 6);
  const starts = [0];
  let at = 0;
  for (const values of buckets) {
    for (let i = 0; i < values.length; i += 8, at += 4) {
      for (let j = 0; j < 4; j++) {
        places[at + j] = Math.round(values[i + j]);
        looks[at + j] = values[i + 4 + j];
      }
    }
    for (let face = starts[starts.length - 1]; face < at / 16; face++) {
      QUAD.forEach((corner, i) => (order[face * 6 + i] = face * 4 + corner));
    }
    starts.push(at / 16);
    yield;
  }
  return { places, looks, order, starts };
}
