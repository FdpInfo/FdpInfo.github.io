import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "src");
const MESSAGES = join(ROOT, "messages");
const LOCALES = ["pt", "es", "ru", "zh"];
const ORIGINAL = /^community\.players\.quotes\./;
const LONG = 24;

async function load(path) {
  const { outputText } = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  if (/^export \{ default \} from/m.test(outputText)) return null;
  return (await import(`data:text/javascript,${encodeURIComponent(outputText)}`)).default;
}

function flatten(value, path) {
  if (typeof value === "string") return [[path, value]];
  return Object.entries(value).flatMap(([key, item]) => flatten(item, `${path}.${key}`));
}

const fields = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join(" ");
const links = (text) => [...text.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)].map(([, target]) => target).sort().join(" ");
const problems = [];

for (const file of readdirSync(join(MESSAGES, "en"))) {
  const name = file.replace(/\.ts$/, "");
  const source = new Map(flatten(await load(join(MESSAGES, "en", file)), name));
  for (const locale of LOCALES) {
    const messages = await load(join(MESSAGES, locale, file));
    if (!messages) {
      problems.push(`${locale}/${file}: not translated`);
      continue;
    }
    const translated = new Map(flatten(messages, name));
    for (const [path, text] of source) {
      const other = translated.get(path);
      if (other === undefined) problems.push(`${locale}: ${path} is missing`);
      else if ((text && !other.trim()) || other !== other.trim()) problems.push(`${locale}: ${path} is empty or has extra spaces`);
      else if (fields(other) !== fields(text)) problems.push(`${locale}: ${path} should have ${fields(text) || "no fields"}`);
      else if (links(other) !== links(text)) problems.push(`${locale}: ${path} should link to ${links(text) || "nothing"}`);
      else if (other === text && text.length > LONG && !ORIGINAL.test(path)) problems.push(`${locale}: ${path} is still in English`);
    }
    for (const path of translated.keys()) {
      if (!source.has(path)) problems.push(`${locale}: ${path} does not exist in English`);
    }
  }
}

const names = JSON.parse(readFileSync(join(ROOT, "data", "client.json"), "utf8")).modules.map(({ name }) => name);
for (const locale of ["en", ...LOCALES]) {
  const about = JSON.parse(readFileSync(join(ROOT, "data", "descriptions", `${locale}.json`), "utf8"));
  for (const name of names) {
    if (!about[name]?.trim()) problems.push(`${locale}: module ${name} has no description`);
    else if (/UNTRANSLATED|TODO/.test(about[name])) problems.push(`${locale}: module ${name} is not translated`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problems`);
  process.exit(1);
}
console.log(`Messages match in ${LOCALES.length + 1} languages, with ${names.length} module descriptions each.`);
