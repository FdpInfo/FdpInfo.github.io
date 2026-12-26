import { newPiece } from "./info";
import type { ElementType, Piece } from "./types";

export type LayoutName = "standard" | "pvp" | "minimal" | "full";
export type Layout = { name: LayoutName | null; pieces: readonly Piece[] };

type Part = {
  type: ElementType;
  room?: number;
} & Parameters<typeof newPiece>[1];

const THIN = { fontName: "Outfit Regular", fontSize: 40 };
const NOTHING = { hex: "#00000000", follow: false };
const SHADE = { hex: "#00000096", follow: false };
const THEME = { hex: "#ffffffff", follow: true };

const PARTS: Record<LayoutName, readonly Part[]> = {
  standard: [{ type: "Watermark" }, { type: "Arraylist" }, { type: "Scoreboard" }, { type: "Notifications" }],
  pvp: [
    { type: "Text", x: 8, y: 9, options: { DisplayText: "%fps% FPS   %ping% ms   %cps% CPS", Background: SHADE } },
    { type: "Arraylist", options: { "Rect-Mode": "Outline", DisplayIcons: false } },
    { type: "Armor", horizontal: "Right", vertical: "Middle", x: 48, y: 36 },
    { type: "Cooldown", y: -50 },
    { type: "Targets", x: 63, y: -58, options: { Style: "CrossSine", Color: "Health" } },
    { type: "Keystrokes", vertical: "Down", x: 6, y: 138, options: { "Press color": THEME } },
    { type: "Effects" },
  ],
  minimal: [
    { type: "Text", x: 6, y: 6, scale: 1.8, options: { DisplayText: "FDP", Color: THEME } },
    { type: "Text", vertical: "Down", x: 10, y: 22, options: { DisplayText: "%fps% fps", Font: THIN } },
    {
      type: "Arraylist",
      x: 6,
      y: 8,
      options: {
        "Rect-Mode": "None",
        BackgroundColor: NOTHING,
        DisplayIcons: false,
        ModuleCase: "Lowercase",
        Font: THIN,
      },
    },
  ],
  full: [
    { type: "Watermark" },
    { type: "Arraylist" },
    { type: "PerformanceStats", x: 182, y: 8, room: 480 },
    { type: "Radar", x: 6, y: 108 },
    { type: "Scoreboard", horizontal: "Right", x: 10, y: 84 },
    { type: "Targets", vertical: "Down", x: 58, y: 118 },
    { type: "Keystrokes", vertical: "Down", x: 6, y: 138 },
    { type: "HotKeys", vertical: "Down", x: 92, y: 76, room: 480 },
    { type: "Armor", horizontal: "Left", x: 180, y: 78, room: 600 },
    { type: "Inventory", vertical: "Down", x: 230, y: 72, options: { Title: "None" }, room: 600 },
    { type: "Notifications", y: 36 },
    { type: "Effects" },
  ],
};

export const LAYOUTS = Object.keys(PARTS) as LayoutName[];

export function layoutOf(name: LayoutName, width = Infinity): Layout {
  const parts = PARTS[name].filter(({ room = 0 }) => width >= room);
  return { name, pieces: parts.map(({ type, room, ...changes }) => newPiece(type, changes)) };
}
