import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join } from "node:path";

const OUT = "out";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const TYPES = "svg|png|jpe?g|gif|webp|avif|ico|css|m?js|mp4|webm|woff2?|ttf|otf|txt|zip|json|xml";
const IN_HTML = new RegExp(`(?:src|href|poster|srcset)="([^"?#]+\\.(?:${TYPES}))(?:[?#][^"]*)?"`, "gi");
const IN_META = new RegExp(`content="https://fdpinfo\\.github\\.io(/[^"?#]+\\.(?:${TYPES}))"`, "gi");
const IN_CODE = new RegExp(`["'\`(](/(?:media|_next)/[\\w./-]+\\.(?:${TYPES}))`, "gi");

if (!existsSync(OUT)) {
  console.error(`"${OUT}/" does not exist. Run the build first.`);
  process.exit(1);
}

const files = readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath ?? entry.path, entry.name));
const problems = new Set();
let checked = 0;

const check = (url, prefixed, file) => {
  if (!url.startsWith("/") || url.startsWith("//")) return;
  checked++;
  if (prefixed && BASE && !url.startsWith(`${BASE}/`)) {
    problems.add(`${url} has no base path (${file})`);
    return;
  }
  const path = BASE && url.startsWith(`${BASE}/`) ? url.slice(BASE.length) : url;
  if (!existsSync(join(OUT, decodeURIComponent(path)))) problems.add(`${url} does not exist (${file})`);
};

for (const file of files) {
  const type = extname(file);
  if (type === ".html") {
    const html = readFileSync(file, "utf8");
    for (const [, url] of html.matchAll(IN_HTML)) check(url, true, file);
    for (const [, url] of html.matchAll(IN_META)) check(url, false, file);
  } else if ((type === ".js" || type === ".css") && file.includes("_next")) {
    for (const [, url] of readFileSync(file, "utf8").matchAll(IN_CODE)) check(url, type === ".css", file);
  }
}

if (problems.size) {
  console.error([...problems].join("\n"));
  console.error(`\n${problems.size} broken references`);
  process.exit(1);
}
console.log(`${checked} references to local files, none broken.`);
