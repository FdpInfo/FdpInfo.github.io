import { ACTS } from "./acts";
import { cursor } from "./cursor";
import { given, onOptions, wasChanged } from "./values";

type Look = Record<string, string | null>;

const px = (value: number) => `${Number(value.toFixed(2))}px`;
const short = (value: number) => String(Number(value.toFixed(3)));

const LINES: Record<string, [size: number, line: string, gap: number]> = {
  Box: [2, "solid", 2],
  OtherBox: [2, "solid", 6],
  "2D": [4, "double", 2],
  Real2D: [1, "solid", 0],
};

function outline(): Look {
  const mode = given("ESP", "Mode", "Box");
  const color = wasChanged("ESP", "ESPColor") ? given("ESP", "ESPColor", "#ffffffff") : null;
  if (mode === "Glow" || mode === "Gaussian") {
    const radius = mode === "Glow" ? given("ESP", "Glow-Radius", 4) * 4 : 22;
    return {
      "data-glow": "on",
      "--esp-glow": `0 0 ${px(radius)} ${px(radius / 4)} ${color ?? "var(--c1)"}`,
    };
  }
  const drawn: Record<string, [number, string, number]> = {
    ...LINES,
    Outline: [given("ESP", "Outline-Width", 3), "solid", 2],
    WireFrame: [given("ESP", "WireFrame-Width", 2), "dashed", 2],
  };
  const [size, line, gap] = drawn[mode] ?? LINES.Box;
  return { "--esp": color, "--esp-size": px(size), "--esp-line": line, "--esp-gap": px(gap) };
}

export function circleTime(): number {
  return (given("JumpCircle", "LifeTime", 20) * 34) / given("JumpCircle", "AnimationSpeed", 1);
}

function circle(): Look {
  const own = given("JumpCircle", "Color", "Theme") === "Custom";
  const [from, to] = given("JumpCircle", "CircleRadius", [0.15, 0.8]);
  return {
    "--ring": own ? given("JumpCircle", "OuterColor", "#006fffff") : null,
    "--ring-in": own ? given("JumpCircle", "InnerColor", "#00000032") : null,
    "--ring-from": short(from * 1.44),
    "--ring-to": short(to * 1.44),
    "--ring-time": `${short(circleTime() / 1000)}s`,
    "--ring-way": given("JumpCircle", "BlackHole", false) ? "reverse" : null,
  };
}

const LOOKS: [module: string, names: string[], make: () => Look][] = [
  [
    "ChineseHat",
    ["--hat"],
    () => ({
      "--hat": wasChanged("ChineseHat", "Color")
        ? given("ChineseHat", "Color", "#00a0ff96").slice(0, 7)
        : null,
    }),
  ],
  ["ClickGUI", ["--gui-scale"], () => ({ "--gui-scale": short(given("ClickGUI", "Scale", 1)) })],
  ["Crosshair", ["--cursor"], () => ({ "--cursor": cursor() })],
  ["ESP", ["data-glow", "--esp", "--esp-size", "--esp-line", "--esp-gap", "--esp-glow"], outline],
  [
    "FireFlies",
    ["--fly", "--fly-size"],
    () => ({
      "--fly": given("FireFlies", "CustomColor", false)
        ? given("FireFlies", "Color", "#ffc800ff")
        : null,
      "--fly-size": px(5 * given("FireFlies", "ParticleSize", 1)),
    }),
  ],
  [
    "JumpCircle",
    ["--ring", "--ring-in", "--ring-from", "--ring-to", "--ring-time", "--ring-way"],
    circle,
  ],
  [
    "SpinBot",
    ["--spin"],
    () => ({ "--spin": `${short(Math.max(0.15, 22 / given("SpinBot", "Speed", 20)))}s` }),
  ],
  [
    "XRay",
    ["--xray"],
    () => ({ "--xray": short(0.16 + (given("XRay", "BackgroundOpacity", 0) / 255) * 0.84) }),
  ],
  [
    "Zoom",
    ["--zoom", "--zoom-time"],
    () => ({
      "--zoom": short(1 + (given("Zoom", "Zoom", 3) - 1) * 0.55),
      "--zoom-time": `${short(
        (6 * given("Zoom", "DurationFactor", 1)) / Math.sqrt(given("Zoom", "Speed", 100))
      )}s`,
    }),
  ],
];

function put(name: string, value: string | null | undefined) {
  const root = document.documentElement;
  if (name.startsWith("data-")) root.toggleAttribute(name, Boolean(value));
  else if (value) root.style.setProperty(name, value);
  else root.style.removeProperty(name);
}

function apply() {
  for (const [module, names, make] of LOOKS) {
    const look = wasChanged(module, ...ACTS[module]) ? make() : {};
    for (const name of names) put(name, look[name]);
  }
}

export function bootPaint() {
  onOptions(apply);
  apply();
}
