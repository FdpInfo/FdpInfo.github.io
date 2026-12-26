import { clamp, hash, type Rgb } from "./math";
import { TILES, type Tile } from "./world";

type Paint = (x: number, y: number, grain: number, coarse: number) => [number, number, number, number?];

const SIDE = 16;
const SOLID = 200;
const LIT = 255;

const tone = ([r, g, b]: Rgb, amount: number): Rgb => [r * amount, g * amount, b * amount];
const speck = (color: Rgb, amount: number): Paint => (x, y, grain, coarse) =>
  tone(color, 1 + (grain - 0.5) * amount + (coarse - 0.5) * amount * 0.7);

const GRASS: Rgb = [104, 150, 62];
const DIRT: Rgb = [124, 90, 62];
const STONE: Rgb = [122, 122, 126];
const WOOD: Rgb = [166, 131, 80];
const BARK: Rgb = [96, 74, 46];
const NIGHT: Rgb = [66, 48, 34];
const PINE: Rgb = [58, 43, 28];

const grass = speck(GRASS, 0.34);
const dirt = speck(DIRT, 0.36);

const boards = (color: Rgb): Paint => (x, y, grain) => {
  const row = y >> 2;
  const joint = (x + row * 7) % 16 === 3;
  const edge = y % 4 === 3 ? 0.68 : joint ? 0.76 : 1;
  return tone(color, edge * (0.93 + hash(x >> 2, row, 40) * 0.12 + (grain - 0.5) * 0.1));
};

const trunk = (color: Rgb): Paint => (x, y, grain) => {
  const seam = hash(x, y >> 3, 41);
  return tone(color, (seam < 0.3 ? 0.68 : seam > 0.8 ? 1.2 : 1) * (0.92 + grain * 0.16));
};

const foliage = (color: Rgb, holes: number): Paint => (x, y, grain, coarse) => {
  const open = grain * 0.55 + coarse * 0.45 < holes;
  return open ? [0, 0, 0, 0] : tone(color, 0.74 + hash(x, y, 43) * 0.44);
};

const blossom = (petal: Rgb, heart: Rgb): Paint => (x, y) => {
  const [i, j] = [x - 7.5, y - 5.5];
  if (Math.abs(i) + Math.abs(j) <= 1) return heart;
  if (Math.abs(i) + Math.abs(j) <= 3 && Math.max(Math.abs(i), Math.abs(j)) < 2.6) return tone(petal, y > 6 ? 0.8 : 1);
  if ((x === 7 && y > 7) || (y === 11 && x > 7 && x < 10) || (y === 12 && x > 4 && x < 8)) return [74, 118, 48];
  return [0, 0, 0, 0];
};

const door = (glass: boolean): Paint => (x, y, grain) => {
  if (x < 1 || x > 14) return tone(NIGHT, 0.8);
  if (glass && y > 2 && y < 11 && x > 2 && x < 13) return x === 7 || x === 8 || y === 6 ? tone(WOOD, 0.62) : [255, 196, 104, LIT];
  if (!glass && y === 2 && x === 12) return [220, 200, 150];
  return tone(WOOD, (x % 5 === 0 ? 0.6 : 0.8) + grain * 0.08);
};

const PAINTS: Record<Tile, Paint> = {
  grass,
  side: (x, y, grain, coarse) => (y < 3 + hash(x, 0, 44) * 2.6 ? grass : dirt)(x, y, grain, coarse),
  dirt,
  stone: speck(STONE, 0.22),
  sand: speck([214, 200, 150], 0.12),
  gravel: speck([130, 125, 122], 0.42),
  snow: speck([236, 242, 250], 0.06),
  water: (x, y) => tone([64, 108, 176], 0.94 + hash(x >> 2, y, 45) * 0.12),
  log: trunk(BARK),
  rings: (x, y) => tone(WOOD, Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)) > 6.6 ? 0.56 : (Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)) | 0) % 2 ? 0.86 : 1),
  leaves: foliage([74, 126, 46], 0.3),
  needles: foliage([50, 92, 62], 0.26),
  planks: boards(WOOD),
  roof: boards([92, 62, 44]),
  cobble: (x, y, grain) => {
    const [i, j] = [(x + (y >> 2) * 3) % 16, y];
    const gap = i % 5 === 0 || j % 4 === 3;
    return tone(STONE, gap ? 0.58 : 0.86 + hash(i / 5 | 0, j >> 2, 46) * 0.26 + (grain - 0.5) * 0.12);
  },
  window: (x, y) =>
    x < 1 || x > 14 || y < 1 || y > 14 || x === 7 || x === 8 || y === 7 || y === 8
      ? tone(NIGHT, 1)
      : [255, 200 + (x + y) % 3 * 6, 116, LIT],
  doorTop: door(true),
  doorLow: door(false),
  tuft: (x, y) => {
    const up = 15 - y;
    for (let blade = 0; blade < 8; blade++) {
      const tall = 5 + hash(blade, 1, 47) * 9;
      const lean = (hash(blade, 2, 47) - 0.5) * 7;
      const foot = 1.5 + blade * 1.8;
      if (up <= tall && Math.abs(foot + lean * (up / tall) ** 2 - x) < (up < 3 ? 0.9 : 0.55)) {
        return tone(GRASS, 0.62 + (up / 15) * 0.6 + hash(blade, 3, 47) * 0.16);
      }
    }
    return [0, 0, 0, 0];
  },
  poppy: blossom([214, 52, 44], [60, 24, 24]),
  daisy: blossom([238, 238, 232], [236, 196, 70]),
  torch: (x, y) => {
    if (x < 7 || x > 8 || y < 5) return [0, 0, 0, 0];
    return y < 7 ? [255, 238, 180, LIT] : y < 8 ? [255, 184, 84, LIT] : tone(WOOD, x === 7 ? 0.8 : 0.62);
  },
  bark: trunk(PINE),
  pole: trunk([112, 86, 52]),
  lamp: (x, y) => {
    const rim = Math.min(x, y, 15 - x, 15 - y);
    if (rim < 2) return tone(NIGHT, 1.1);
    const warm = 0.78 + hash(x >> 1, y >> 1, 49) * 0.22;
    return [255 * Math.min(1, warm + 0.06), 214 * warm, 138 * warm, LIT];
  },
};

export function paintAtlas(): { width: number; height: number; pixels: Uint8Array } {
  const width = SIDE * TILES.length;
  const height = SIDE * 2;
  const pixels = new Uint8Array(width * height * 4);
  TILES.forEach((tile, index) => {
    const sum = [0, 0, 0, 0];
    let filled = 0;
    for (let y = 0; y < SIDE; y++) {
      for (let x = 0; x < SIDE; x++) {
        const grain = hash(x, y, 50 + index);
        const coarse = hash(x >> 1, y >> 1, 90 + index);
        const [r, g, b, a = SOLID] = PAINTS[tile](x, y, grain, coarse);
        const color = [r, g, b, a].map((value) => clamp(Math.round(value), 0, 255));
        pixels.set(color, (y * width + index * SIDE + x) * 4);
        if (a === 0) continue;
        filled++;
        color.forEach((value, i) => (sum[i] += value));
      }
    }
    const thin = filled < (SIDE * SIDE) / 2;
    const mean = sum.map((value, i) => (thin && i === 3 ? 0 : Math.round(value / filled)));
    for (let y = SIDE; y < height; y++) {
      for (let x = 0; x < SIDE; x++) pixels.set(mean, (y * width + index * SIDE + x) * 4);
    }
  });
  return { width, height, pixels };
}
