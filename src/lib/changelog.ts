import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ProductKey } from "./products";

export const CHANGE_TYPES = ["added", "fixed", "changed", "removed"] as const;
export type ChangeType = (typeof CHANGE_TYPES)[number];
export type Change = { type: ChangeType; text: string };
export type ChangeGroup = { title: string | null; items: Change[] };
export type Version = {
  name: string;
  note: string;
  count: number;
  groups: ChangeGroup[];
};

const SIGNS: Record<string, ChangeType> = {
  "+": "added",
  "*": "fixed",
  "~": "changed",
  "-": "removed",
};

function lines(name: string, folder = "public/database"): string[] {
  const file = join(process.cwd(), folder, name);
  return readFileSync(file, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function note(text: string): string {
  return text.replace(/^\((.*)\)$/, "$1").replace(/:$/, "").trim();
}

function parse(all: string[], heading: RegExp): Version[] {
  const versions: Version[] = [];
  let version: Version | null = null;
  let group: ChangeGroup | null = null;
  for (const line of all) {
    const head = line.match(heading);
    if (head) {
      version = { name: head[1], note: note(head[2]), count: 0, groups: [] };
      versions.push(version);
      group = null;
      continue;
    }
    if (!version) continue;
    const title = line.match(/^>\s+(.+)$/);
    if (title) {
      group = { title: title[1].trim(), items: [] };
      version.groups.push(group);
      continue;
    }
    const change = line.match(/^([+*~-])\s+(.+)$/);
    if (!change) continue;
    if (!group) {
      group = { title: null, items: [] };
      version.groups.push(group);
    }
    group.items.push({ type: SIGNS[change[1]], text: change[2].trim() });
    version.count++;
  }
  return versions;
}

export function getChangelog(product: ProductKey = "fdp"): Version[] {
  return product === "fdp"
    ? parse(lines("changelogs.txt"), /^~\s*(B\d+)\b\s*(.*)$/)
    : parse(lines(`${product}.txt`, "src/data/changelogs"), /^#\s*(\S+)\s*(.*)$/);
}

export function getIssues(): { version: string; items: string[] } {
  const all = lines("bugs.txt");
  const head = all.map((line) => line.match(/^#\s*(b\d+)/i)).find(Boolean);
  return {
    version: head ? head[1].toUpperCase() : "",
    items: all.flatMap((line) => line.match(/^\*\s+(.+)$/)?.[1].trim() ?? []),
  };
}

export function getRelease(): string {
  return lines("data.txt").join("").split("///")[5]?.toUpperCase() || "B18";
}
