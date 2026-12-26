import data from "./data.json";
import { FONTS, SILENT } from "./elements";
import type { Condition, ElementInfo, ElementType, Font, Horizontal, Option, Options, Piece, Vertical } from "./types";

export const INFO = data as unknown as readonly ElementInfo[];
export const HORIZONTAL: readonly Horizontal[] = ["Left", "Middle", "Right"];
export const VERTICAL: readonly Vertical[] = ["Up", "Middle", "Down"];
export const LONGEST = 80;

const BY_TYPE = new Map(INFO.map((info) => [info.type, info]));

let count = 0;

export function isType(type: unknown): type is ElementType {
  return BY_TYPE.has(type as ElementType);
}

export function infoOf(type: ElementType): ElementInfo {
  return BY_TYPE.get(type)!;
}

function defaultsOf(type: ElementType): Options {
  return Object.fromEntries(infoOf(type).options.map(({ name, value }) => [name, value]));
}

export function newPiece(type: ElementType, changes: Partial<Omit<Piece, "id" | "type">> = {}): Piece {
  const { x, y, horizontal, vertical } = infoOf(type);
  return {
    x,
    y,
    scale: 1,
    horizontal,
    vertical,
    ...changes,
    id: String(++count),
    type,
    options: { ...defaultsOf(type), ...changes.options },
  };
}

export function fontOf({ fontName, fontSize }: Font) {
  return FONTS.find(({ value }) => value.fontName === fontName && value.fontSize === fontSize);
}

export function alphaOf(hex: string): number {
  return parseInt(hex.slice(7, 9), 16);
}

export function shownOptions(
  type: ElementType,
  options: Options,
  modules: readonly string[]
): readonly Option[] {
  const all = infoOf(type).options;
  const shown = ({ when }: Option): boolean => !when || when.some((group) => group.every(holds));
  const holds = (condition: Condition): boolean => {
    const { option: name, is, not, min, alpha, follow, module } = condition;
    if (module) return !is || is.includes(modules.includes(module));
    const option = all.find((other) => other.name === name)!;
    const value = option.kind === "switch" && !shown(option) ? false : options[option.name];
    if (typeof value === "object") {
      if (!("hex" in value)) return true;
      return (alpha === undefined || alphaOf(value.hex) >= alpha) && (follow === undefined || value.follow === follow);
    }
    return (
      (!is || is.includes(value)) &&
      (!not || !not.includes(value)) &&
      (min === undefined || Number(value) >= min)
    );
  };
  return all.filter((option) => !SILENT[type]?.includes(option.name) && shown(option));
}
