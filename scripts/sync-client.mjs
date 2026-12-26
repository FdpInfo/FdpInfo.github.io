import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readOptions } from "./client/options.mjs";

const client = process.argv[2];
if (!client || !existsSync(join(client, "src/main/java/net/ccbluex/liquidbounce"))) {
  console.error("Usage: node scripts/sync-client.mjs <path to an FDPClient checkout>");
  process.exit(1);
}

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = join(ROOT, "src", "data");
const OPTIONS = join(ROOT, "public", "options");
const SOURCE = join(client, "src/main/java/net/ccbluex/liquidbounce");
const LANG = join(client, "src/main/resources/assets/minecraft/fdpclient/lang");
const LOCALES = { en: "en_US", pt: "pt_BR", ru: "ru_RU", zh: "zh_CN", es: null };

const read = (path) => readFileSync(path, "utf8");
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]
  );
const hex = (rgb) => `#${rgb.map((n) => Number(n).toString(16).padStart(2, "0")).join("")}`;
const block = (text, start) => {
  const from = text.indexOf(start);
  if (from < 0) throw new Error(`Not found in the client source: ${start}`);
  const open = text.indexOf("(", from + start.length - 1);
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    if (text[i] === "(") depth++;
    if (text[i] === ")" && --depth === 0) return text.slice(open + 1, i);
  }
  throw new Error(`Unclosed block: ${start}`);
};
const strings = (text) => [...text.matchAll(/"([^"]+)"/g)].map((match) => match[1]);

const groups = Object.fromEntries(
  [...read(join(SOURCE, "features/module/Category.kt")).matchAll(/^\s+([A-Z_]+)\("([^"]+)", "[^"]+"\)[,;]/gm)].map(
    (match) => [match[1], match[2]]
  )
);
const MODULE =
  /object\s+\w+\s*:\s*Module\(\s*(?:name\s*=\s*)?"([^"]+)"\s*,\s*(?:category\s*=\s*)?Category\.(\w+)(?:\s*,\s*(?:subCategory\s*=\s*)?Category\.SubCategory\.(\w+))?/g;
const RECORDER = /object\s+\w+\s*:\s*ChartRecorderModule\(\s*"([^"]+)"\s*\)/g;
const forced = {};
const modules = walk(join(SOURCE, "features/module/modules"))
  .filter((file) => file.endsWith(".kt"))
  .flatMap((file) => {
    const source = read(file);
    return [...source.matchAll(MODULE), ...source.matchAll(RECORDER)].map((match) => {
      const { index, 1: name } = match;
      const [category, group] = match[2] ? [match[2], match[3]] : ["OTHER", "MISCELLANEOUS"];
      const own = block(source.slice(index), "Module(").match(/forcedDescription\s*=\s*"([^"]+)"/);
      if (own) forced[name] = own[1];
      return {
        name,
        category: category.toLowerCase(),
        group: groups[group] ?? "General",
      };
    });
  })
  .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

const expected = Number(
  read(join(SOURCE, "features/module/ModuleRegistryValidator.kt")).match(/EXPECTED_BUILT_IN_MODULES\s*=\s*(\d+)/)?.[1]
);
if (modules.length !== expected) {
  throw new Error(`Found ${modules.length} modules, but the client registers ${expected}`);
}

const themeSource = read(join(SOURCE, "utils/client/ClientThemesUtils.kt"));
const pairs = {};
for (const text of [block(themeSource, "val colorMap = mapOf("), themeSource.slice(themeSource.indexOf("fun themeGradient"))]) {
  for (const match of text.matchAll(
    /"(\w+)"\s*(?:to|->)\s*Pair\(\s*Color\(([\d,\s]+)\)\s*,\s*Color\(([\d,\s]+)\)\s*\)/g
  )) {
    pairs[match[1]] ??= [match[2], match[3]].map((rgb) => hex(rgb.split(",")));
  }
}
const animated = { rainbow: ["#ff0000", "#80ff00"], astolfo: ["#ff66ff", "#66ffff"] };
const CLICK_GUI = join(SOURCE, "ui/client/clickgui");
const listed = [
  ...strings(block(read(join(CLICK_GUI, "sidegui/managers/SideGuiColorManager.kt")), "private val themeColors = arrayOf(")),
  ...strings(
    block(read(join(CLICK_GUI, "style/styles/nextgen/NextGenClickGuiBridge.kt")), "private val THEME_MODES = arrayOf(")
  ),
];
const unique = listed.filter(
  (name, index) => listed.findIndex((other) => other.toLowerCase() === name.toLowerCase()) === index
);
const themes = unique.map((name) => {
  const pair = pairs[name.toLowerCase()] ?? animated[name.toLowerCase()];
  if (!pair) throw new Error(`Theme without colors: ${name}`);
  return { name, from: pair[0], to: pair[1], animated: name.toLowerCase() in animated };
});

const capes = strings(
  read(join(SOURCE, "ui/client/gui/GuiCapeManager.kt")).match(/"Mode",\s*arrayOf\(([\s\S]*?)\)/)[1]
);

const flatten = (value, prefix = "") =>
  Object.entries(value).flatMap(([key, item]) =>
    item && typeof item === "object" ? flatten(item, `${prefix}${key}.`) : [[`${prefix}${key}`, item]]
  );
const official = (locale) =>
  Object.fromEntries(
    flatten(JSON.parse(read(join(LANG, `${locale}.json`))))
      .map(([key, value]) => [key.match(/^(?:translations\.)?module\.([^.]+)\.description$/)?.[1]?.toLowerCase(), value])
      .filter(([key, value]) => key && value)
  );

const corrections = JSON.parse(read(join(DATA, "descriptions", "corrections.json")));
const json = (value) => `${JSON.stringify(value, null, 2)}\n`;
for (const [locale, file] of Object.entries(LOCALES)) {
  const path = join(DATA, "descriptions", `${locale}.json`);
  const known = existsSync(path) ? JSON.parse(read(path)) : {};
  const fresh = file ? official(file) : {};
  const result = {};
  const missing = [];
  for (const { name } of modules) {
    const text =
      corrections[name]?.[locale] ??
      (locale === "en" ? forced[name] : undefined) ??
      fresh[name.toLowerCase()] ??
      known[name];
    if (text) result[name] = text.trim();
    else missing.push(name);
  }
  writeFileSync(path, json(result));
  console.log(`${locale}: ${Object.keys(result).length}/${modules.length}${missing.length ? ` missing ${missing.length}` : ""}`);
}

const { modules: options, notes } = readOptions(SOURCE);
const count = (items) => items.reduce((sum, item) => sum + (item.options ? count(item.options) : 1), 0);
mkdirSync(OPTIONS, { recursive: true });
for (const module of modules) module.options = count(options[module.name] ?? []);
const total = modules.reduce((sum, module) => sum + module.options, 0);
for (const category of new Set(modules.map((module) => module.category))) {
  const rows = modules
    .filter((module) => module.category === category)
    .map(({ name }) => {
      if (!options[name]) throw new Error(`No options were read for ${name}`);
      return `${JSON.stringify(name)}:${JSON.stringify(options[name])}`;
    });
  writeFileSync(join(OPTIONS, `${category}.json`), `{\n${rows.join(",\n")}\n}\n`);
}
console.log(`${total} options, ${notes.length} parts of the source that could not be read`);
for (const { kind, where, text } of notes) console.log(`  ${kind}: ${where} ${text}`);

const commit = execFileSync("git", ["-C", client, "rev-parse", "--short=7", "HEAD"], { encoding: "utf8" }).trim();
writeFileSync(join(DATA, "client.json"), json({ commit, modules, themes, capes }));
console.log(`${modules.length} modules, ${themes.length} themes, ${capes.length} capes from ${commit}`);
