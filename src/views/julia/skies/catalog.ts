export type Pair = [string, string];

export type Values = Record<string, number>;

export type Option = {
  id: string;
  name: string;
  at: string;
  value: number;
  range?: { min: number; max: number; step: number; unit: string };
  choices?: { id: string; name: string }[];
  only?: { id: string; value: number };
};

type View = { yaw: number; pitch: number; fov: number };
type Aim = (valueOf: (option: string) => number) => Partial<View>;

export type Sky = {
  id: string;
  name: string;
  colors: Pair;
  view: View;
  aim?: Aim;
  shoots: boolean;
  options: Option[];
};

export const TOTAL = 35;

export const pictureOf = (id: string, tail = "") =>
  `/media/julia/skies/${id.replaceAll("_", "-")}${tail}.webp`;

export const isChanged = ({ options }: Sky, values: Values = {}) =>
  options.some(({ id, value }) => (values[id] ?? value) !== value);

export function viewOf({ view, aim, options }: Sky, values: Values = {}): View {
  if (!aim) return view;
  const valueOf = (option: string) =>
    values[option] ?? options.find(({ id }) => id === option)!.value;
  return { ...view, ...aim(valueOf) };
}

const slider = (
  id: string,
  name: string,
  at: string,
  value: number,
  [min, max, step]: [number, number, number],
  unit = ""
): Option => ({ id, name, at, value, range: { min, max, step, unit } });

const toggle = (id: string, name: string, at: string, value: number): Option => ({
  id,
  name,
  at,
  value,
});

const choice = (id: string, name: string, at: string, names: Record<string, string>): Option => ({
  id,
  name,
  at,
  value: 0,
  choices: Object.entries(names).map(([key, label]) => ({ id: key, name: label })),
});

const direction = (id: string, name: string, at: string, value = 0): Option =>
  slider(id, name, at, value, [0, 359, 1], "°");

const amount = (id: string, name: string, at: string, value: number): Option =>
  slider(id, name, at, value, [0, 1, 0.05]);

const shared = (sky: string, stars: boolean, own: Option[], sized = true): Option[] => [
  ...own,
  slider(`${sky}.speed`, "Speed", "speed", 1, [0, 3, 0.05], "x"),
  ...(sized ? [slider(`${sky}.scale`, "Size", "uScale", 1, [0.5, 2, 0.05], "x")] : []),
  slider(`${sky}.brightness`, "Brightness", "uBright", 1, [0.2, 1.5, 0.05]),
  slider(`${sky}.saturation`, "Saturation", "uSat", 1, [0, 1.5, 0.05]),
  slider(`${sky}.contrast`, "Contrast", "uContrast", 1, [0.5, 1.5, 0.05]),
  ...(stars ? [slider(`${sky}.starDensity`, "Star Density", "uStars", 0.5, [0.05, 1, 0.05])] : []),
];

type Extra = { stars?: boolean; shoots?: boolean; own?: Option[]; sized?: boolean; aim?: Aim };

const sky = (
  id: string,
  name: string,
  colors: Pair,
  [yaw, pitch, fov]: [number, number, number],
  { stars = false, shoots = stars, own = [], sized = true, aim }: Extra = {}
): Sky => ({
  id,
  name,
  colors,
  view: { yaw, pitch, fov },
  aim,
  shoots,
  options: shared(id, stars, own, sized),
});

export const SKIES: Sky[] = [
  sky("black_hole", "Black Hole", ["#ff9a3c", "#ffe9bd"], [24, 17, 52], { stars: true, shoots: false }),
  sky("aurora_night", "Aurora Night", ["#38ff9c", "#b04dff"], [0, 20, 70], { stars: true }),
  sky("synthwave", "Synthwave", ["#ff3cac", "#22d3ff"], [0, 14, 70], { stars: true }),
  sky("golden_hour", "Golden Hour", ["#ff8a3d", "#e0608f"], [-77, 20, 70], { stars: true, shoots: false }),
  sky("the_watcher", "The Watcher", ["#141414", "#f2eee4"], [0, 18, 54], {
    aim: (valueOf) => ({
      yaw: valueOf("watcher.direction"),
      pitch: Math.max(8, valueOf("watcher.height") - 10),
    }),
    own: [
      direction("watcher.direction", "Direction", "uOptA.x"),
      slider("watcher.height", "Height", "uOptA.y", 28, [5, 80, 1], "°"),
      slider("watcher.size", "Size", "uOptA.z", 1, [0.5, 2, 0.05], "x"),
      amount("watcher.blink", "Blink Rate", "uOptA.w", 0.5),
      slider("watcher.dots", "Dot Size", "uOptB.z", 1, [0.5, 2, 0.05], "x"),
      toggle("watcher.follow", "Follow Me", "uOptB.x", 1),
      toggle("watcher.invert", "Invert", "uOptB.y", 0),
    ],
    sized: false,
  }),
  sky("void_rift", "Void Rift", ["#5b1fd1", "#e040fb"], [8, 28, 82], {
    stars: true,
    aim: (valueOf) => ({
      yaw: 8 + (valueOf("rift.placement") === 2 ? valueOf("rift.direction") : 0),
      pitch: valueOf("rift.placement") === 1 ? 75 : 28,
    }),
    own: [
      slider("rift.size", "Rift Size", "uOptA.x", 1, [0.5, 2, 0.05], "x"),
      amount("rift.energy", "Energy", "uOptA.y", 0.7),
      amount("rift.streaks", "Streaks", "uOptA.z", 0.6),
      amount("rift.sparks", "Sparks", "uOptA.w", 0.5),
      amount("rift.breathing", "Breathing", "uOptB.x", 0.5),
      choice("rift.placement", "Placement", "uOptB.y", {
        north: "High in the North",
        zenith: "Zenith",
        direction: "Direction",
      }),
      {
        ...direction("rift.direction", "Direction", "uOptB.z"),
        only: { id: "rift.placement", value: 2 },
      },
    ],
    sized: false,
  }),
  sky("firefall", "Firefall", ["#b3200e", "#ff7a1a"], [18, 21, 70], {
    aim: (valueOf) => ({ yaw: valueOf("firefall.direction") - 2 }),
    own: [
      amount("firefall.rate", "Streak Rate", "uOptA.x", 0.5),
      slider("firefall.angle", "Fall Angle", "uOptA.y", 25, [0, 60, 1], "°"),
      slider("firefall.blades", "Horizon Blades", "uOptA.z", 8, [0, 16, 1]),
      toggle("firefall.greatBlade", "Great Blade", "uOptA.w", 1),
      {
        ...direction("firefall.direction", "Great Blade Direction", "uOptB.x", 20),
        only: { id: "firefall.greatBlade", value: 1 },
      },
      amount("firefall.embers", "Embers", "uOptB.y", 0.6),
      amount("firefall.smoke", "Smoke", "uOptB.z", 0.8),
    ],
  }),
  sky("neon_lotus", "Neon Lotus", ["#c24bff", "#3d5bff"], [0, 20, 70], { stars: true }),
  sky("code_rain", "Code Rain", ["#3dff6e", "#c8ffd8"], [2, 24, 70], {
    own: [
      slider("rain.columns", "Column Density", "uOptA.x", 1, [0.5, 2, 0.05], "x"),
      slider("rain.speed", "Fall Speed", "uOptA.y", 1, [0.2, 3, 0.05], "x"),
      slider("rain.tail", "Tail Length", "uOptA.z", 1, [0.2, 2, 0.05], "x"),
      slider("rain.glyph", "Glyph Size", "uOptA.w", 1, [0.5, 2, 0.05], "x"),
    ],
  }),
  sky("anime_sky", "Anime Sky", ["#3d8bff", "#a5b8ea"], [4, 17, 70]),
  sky("molten_marble", "Molten Marble", ["#ff1414", "#8a0000"], [-90, 24, 70], { stars: true }),
  sky("kaleidoscope", "Kaleidoscope", ["#c04bff", "#ff5ad9"], [20, 43, 100], {
    aim: (valueOf) =>
      valueOf("kaleido.center") ? { yaw: valueOf("kaleido.direction"), pitch: 18 } : {},
    own: [
      slider("kaleido.petals", "Petals", "uOptA.x", 8, [4, 12, 1]),
      slider("kaleido.spacing", "Ring Spacing", "uOptA.y", 1, [0.5, 2, 0.05], "x"),
      slider("kaleido.zoom", "Zoom Speed", "uOptA.z", 1, [0, 2, 0.05], "x"),
      slider("kaleido.spin", "Rotation", "uOptA.w", 0.2, [-1, 1, 0.05]),
      amount("kaleido.blur", "Outer Blur", "uOptB.x", 0.6),
      choice("kaleido.center", "Center", "uOptB.y", { zenith: "Overhead", horizon: "Horizon" }),
      {
        ...direction("kaleido.direction", "Direction", "uOptB.z"),
        only: { id: "kaleido.center", value: 1 },
      },
    ],
  }),
  sky("cherry_blossom", "Cherry Blossom", ["#ffb3d1", "#c3b6ff"], [22, 16, 70]),
  sky("liquid_vortex", "Liquid Vortex", ["#ff52e4", "#7466ff"], [20, 43, 100], { stars: true }),
];
