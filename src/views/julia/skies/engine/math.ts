export type Rgb = [number, number, number];

export const RAD = Math.PI / 180;

export const clamp = (value: number, least: number, most: number) =>
  Math.max(least, Math.min(most, value));

export const lerp = (from: number, to: number, part: number) => from + (to - from) * part;

export const smooth = (from: number, to: number, value: number) => {
  const part = clamp((value - from) / (to - from), 0, 1);
  return part * part * (3 - 2 * part);
};

export const mixed = (from: Rgb, to: Rgb, part: number) =>
  from.map((value, i) => lerp(value, to[i], part)) as Rgb;

export const colorOf = (hex: string) =>
  [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255) as Rgb;

export const around = (angle: number) => ((((angle + 180) % 360) + 360) % 360) - 180;

export function hash(x: number, z: number, seed: number): number {
  let n = Math.imul(x, 374761393) + Math.imul(z, 668265263) + Math.imul(seed, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function noise(x: number, z: number, size: number, seed: number): number {
  const [u, v] = [x / size, z / size];
  const [i, j] = [Math.floor(u), Math.floor(v)];
  const [s, t] = [smooth(0, 1, u - i), smooth(0, 1, v - j)];
  return lerp(
    lerp(hash(i, j, seed), hash(i + 1, j, seed), s),
    lerp(hash(i, j + 1, seed), hash(i + 1, j + 1, seed), s),
    t
  );
}
