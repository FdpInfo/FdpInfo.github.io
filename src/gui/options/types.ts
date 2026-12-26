export type Value = boolean | number | string | readonly number[] | readonly string[];

export type Rule =
  | { all: Rule[] }
  | { any: Rule[] }
  | { not: Rule }
  | {
      option: string;
      end?: 0 | 1;
      is?: (boolean | number | string)[];
      has?: string;
      above?: number;
      from?: number;
      below?: number;
      upTo?: number;
    };

type Limits = { min: number; max: number; suffix?: string };

type Kind =
  | { kind: "switch"; value: boolean }
  | ({ kind: "whole" | "decimal"; value: number } & Limits)
  | ({ kind: "wholes" | "decimals"; value: [number, number] } & Limits)
  | { kind: "choice"; value: string; choices: string[] }
  | { kind: "choices"; value: string[]; choices: string[] }
  | { kind: "color" | "text"; value: string }
  | { kind: "block" | "font" | "key" | "file"; value?: undefined };

export type Option = { name: string; key?: string; about?: string; when?: Rule } & Kind;
export type Group = { group: string; when?: Rule; options: Entry[] };
export type Entry = Option | Group;

export function keyOf(option: Option): string {
  return option.key ?? option.name;
}

export function flat(entries: readonly Entry[]): Option[] {
  return entries.flatMap((entry) => ("group" in entry ? flat(entry.options) : [entry]));
}
