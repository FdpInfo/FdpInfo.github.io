import type { Entry, Rule, Value } from "./types";

export type Read = (key: string) => Value | undefined;

export function meets(rule: Rule | undefined, read: Read): boolean {
  if (!rule) return true;
  if ("all" in rule) return rule.all.every((part) => meets(part, read));
  if ("any" in rule) return rule.any.some((part) => meets(part, read));
  if ("not" in rule) return !meets(rule.not, read);
  const { option, end, is, has, above, from, below, upTo } = rule;
  const whole = read(option);
  const value = end !== undefined && Array.isArray(whole) ? whole[end] : whole;
  if (is && !is.includes(value as string)) return false;
  if (has !== undefined && !(Array.isArray(value) && value.includes(has))) return false;
  const amount = Number(value);
  return (
    (above === undefined || amount > above) &&
    (from === undefined || amount >= from) &&
    (below === undefined || amount < below) &&
    (upTo === undefined || amount <= upTo)
  );
}

export function shown(entry: Entry, read: Read): boolean {
  if (!meets(entry.when, read)) return false;
  return !("group" in entry) || entry.options.some((option) => shown(option, read));
}
