const SWORD = [
  ".............ooo",
  "............olho",
  "...........olhmo",
  "..........olhmo.",
  ".........olhmo..",
  "........olhmo...",
  "..e....olhmo....",
  ".eGe..olhmo.....",
  ".eGGeolhmo......",
  "..eGGehmo.......",
  "...eGGeo........",
  "....eGGGe.......",
  "...khegGGe......",
  "..khk..eGe......",
  "gGhk....e.......",
  "Ggg.............",
];

type Corner = readonly [number, number, number];

const PAINT: Record<string, Corner> = {
  o: [0.3, 0, 0],
  l: [0, 0.55, 0.45],
  h: [0.25, 0.75, 0],
  m: [0.85, 0, 0],
  G: [0, 0.25, 0.62],
  g: [0, 0.2, 0.4],
  e: [0.12, 0, 0.12],
  k: [0, 0, 0.14],
};

const SIDE = SWORD.length;
const BACK = 7.5 / SIDE;
const FRONT = 8.5 / SIDE;

export const STRIDE = 9;

export function swordMesh(): Float32Array {
  const corners: number[] = [];
  const quad = (face: Corner, paint: Corner, [a, b, c, d]: Corner[]) => {
    for (const corner of [a, b, c, a, c, d]) corners.push(...corner, ...face, ...paint);
  };
  SWORD.forEach((line, row) => {
    [...line].forEach((mark, column) => {
      const paint = PAINT[mark];
      if (!paint) return;
      const [left, right] = [column / SIDE, (column + 1) / SIDE];
      const [bottom, top] = [1 - (row + 1) / SIDE, 1 - row / SIDE];
      const box = (x: number, y: number, z: number): Corner => [
        x ? right : left,
        y ? top : bottom,
        z ? FRONT : BACK,
      ];
      const open = (across: number, down: number) => !PAINT[SWORD[row + down]?.[column + across]];
      quad([0, 0, 1], paint, [box(0, 0, 1), box(1, 0, 1), box(1, 1, 1), box(0, 1, 1)]);
      quad([0, 0, -1], paint, [box(1, 0, 0), box(0, 0, 0), box(0, 1, 0), box(1, 1, 0)]);
      if (open(1, 0)) {
        quad([1, 0, 0], paint, [box(1, 0, 1), box(1, 0, 0), box(1, 1, 0), box(1, 1, 1)]);
      }
      if (open(-1, 0)) {
        quad([-1, 0, 0], paint, [box(0, 0, 0), box(0, 0, 1), box(0, 1, 1), box(0, 1, 0)]);
      }
      if (open(0, -1)) {
        quad([0, 1, 0], paint, [box(0, 1, 1), box(1, 1, 1), box(1, 1, 0), box(0, 1, 0)]);
      }
      if (open(0, 1)) {
        quad([0, -1, 0], paint, [box(0, 0, 0), box(1, 0, 0), box(1, 0, 1), box(0, 0, 1)]);
      }
    });
  });
  return new Float32Array(corners);
}
