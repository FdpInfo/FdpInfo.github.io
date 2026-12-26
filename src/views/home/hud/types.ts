import type { ReactNode } from "react";

export type ElementType =
  | "Arraylist"
  | "Armor"
  | "BlockCounter"
  | "Cooldown"
  | "Effects"
  | "HotKeys"
  | "Image"
  | "Inventory"
  | "Keystrokes"
  | "Model"
  | "Notifications"
  | "PerformanceStats"
  | "Radar"
  | "RearView"
  | "Scoreboard"
  | "SpotifyDisplay"
  | "TabGUI"
  | "Targets"
  | "Text"
  | "Watermark";

export type Horizontal = "Left" | "Middle" | "Right";
export type Vertical = "Up" | "Middle" | "Down";

export type Color = { hex: string; follow: boolean };
export type Font = { fontName: string; fontSize: number };
export type Value = boolean | number | string | Color | Font;
export type Options = Readonly<Record<string, Value>>;

export type Condition = {
  option?: string;
  is?: readonly (string | number | boolean)[];
  not?: readonly (string | number | boolean)[];
  min?: number;
  alpha?: number;
  follow?: boolean;
  module?: string;
};

export type Option = {
  name: string;
  kind: "switch" | "whole" | "decimal" | "choice" | "color" | "font" | "text";
  value: Value;
  min?: number;
  max?: number;
  choices?: readonly string[];
  suffix?: string;
  when?: readonly (readonly Condition[])[];
};

export type ElementInfo = {
  type: ElementType;
  name: string;
  label: string;
  x: number;
  y: number;
  horizontal: Horizontal;
  vertical: Vertical;
  priority: number;
  single: boolean;
  fixed: boolean;
  starter: boolean;
  options: readonly Option[];
};

export type Piece = {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  scale: number;
  horizontal: Horizontal;
  vertical: Vertical;
  options: Options;
};

export type Box = readonly [left: number, top: number, right: number, bottom: number];

export type DrawProps = {
  options: Options;
  horizontal: Horizontal;
  vertical: Vertical;
  moving: boolean;
  modules: readonly string[];
};

export type Drawing = { box: Box; node: ReactNode };

export type Draw = (props: DrawProps) => Drawing;
