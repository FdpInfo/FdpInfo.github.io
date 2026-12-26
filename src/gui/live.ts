import type { Category } from "@/lib/client-data";

export const LIVE: Record<Category, readonly string[]> = {
  combat: ["AutoClicker", "Criticals", "KillAura", "SpinBot"],
  movement: ["AutoWalk", "Freeze", "HighJump", "Speed", "Step"],
  player: ["QuickTurn", "Scaffold"],
  visual: [
    "Ambience",
    "Breadcrumbs",
    "ChineseHat",
    "Crosshair",
    "ESP",
    "FireFlies",
    "Fullbright",
    "JumpCircle",
    "NoRender",
    "SmoothCamera",
    "Tracers",
    "XRay",
    "Zoom",
  ],
  exploit: ["Ghost", "NoPitchLimit", "Teleport"],
  other: ["FakePlayer", "Notebot", "Panic", "Spammer"],
  client: ["Animations", "CapeManager", "ClickGUI", "HUD", "HudDesigner", "SnakeGame"],
};

export const LIVE_NAMES: ReadonlySet<string> = new Set(
  Object.values(LIVE).flat()
);

export const ACTION_NAMES = [
  "CapeManager",
  "ClickGUI",
  "HighJump",
  "HudDesigner",
  "Panic",
  "SnakeGame",
  "Teleport",
] as const;

export const DEFAULT_ON = [
  "Animations",
  "FireFlies",
  "HUD",
  "JumpCircle",
  "SmoothCamera",
] as const;

export const QUIET_ON = ["HUD"] as const;

export const REMEMBERED: ReadonlySet<string> = new Set([
  "Ambience",
  "Animations",
  "ChineseHat",
  "Crosshair",
  "FireFlies",
  "Fullbright",
  "HUD",
  "JumpCircle",
  "SmoothCamera",
]);

export const MODS_KEY = "fdp-mods";

export function displayName(name: string): string {
  return name === "Fucker" ? "F*cker" : name;
}

export function moduleId(name: string): string {
  return name.toLowerCase();
}

export function isActionName(name: string): boolean {
  return (ACTION_NAMES as readonly string[]).includes(name);
}
