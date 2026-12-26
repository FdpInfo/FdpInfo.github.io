import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { call, chain, closing, color, expression, number, sentence, split, string, uncomment, withoutBodies } from "./kotlin.mjs";

const KINDS = {
  boolean: "switch",
  int: "whole",
  long: "whole",
  float: "decimal",
  double: "decimal",
  intRange: "wholes",
  longRange: "wholes",
  floatRange: "decimals",
  doubleRange: "decimals",
  refreshableRange: "decimals",
  choices: "choice",
  multiSelect: "choices",
  color: "color",
  text: "text",
  mutableList: "text",
  block: "block",
  font: "font",
  keybind: "key",
  fileValue: "file",
};
const LOOSE = { BoolValue: "boolean", IntValue: "int", FloatValue: "float", ListValue: "choices" };
const kindOf = (word) => KINDS[word] ?? KINDS[LOOSE[word]] ?? KINDS[word.replace(/^gated(\w)/, (_, letter) => letter.toLowerCase())];
const KIND = `(?:${Object.keys(KINDS).join("|")}|gated[A-Z]\\w+)`;
const EVENT = new RegExp(
  [
    `\\bva[lr]\\s+(?<property>\\w+)\\s*(?::\\s*[^=\\n{]+?)?\\s*(?:\\bby\\b(?:\\s+lazy\\s*\\{)?|=)\\s*(?=[\\w+(])`,
    `(?<![\\w.])(?<own>addValues?|moveValues|group|setSupport)\\s*(?=[({])`,
    `(?<![\\w.])(?<target>\\w+)\\.(?<method>addValues?|nestInto|setSupport|excludeWithState|${KIND})\\s*(?=[({])`,
    `(?<![\\w)\\]"'.+]\\s*)\\+(?<plus>\\w+)`,
    `\\bthis\\s*\\+=\\s*(?<added>\\w+)`,
    `\\blistOf\\((?<many>[\\w\\s,]+)\\)\\.forEach\\s*\\{\\s*(?<each>\\w+)\\s*->`,
  ].join("|"),
  "g"
);
const CONTAINERS = new Set(["Configurable", "ToggleableValueGroup", "ModeValueGroup"]);

const walk = (folder) =>
  readdirSync(folder, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(folder, entry.name)) : [join(folder, entry.name)]
  );
const escaped = (text) => text.replace(/[$()*+.?[\\\]^{|}]/g, "\\$&");
const constant = (value) => ({ constant: value });
const isTrue = (test) => test === true;

const distinct = (tests) => {
  const seen = new Set();
  return tests.filter((test) => {
    const text = JSON.stringify(test, (key, value) => (key === "home" || key === "gates" ? undefined : value));
    return !seen.has(text) && seen.add(text);
  });
};

function every(tests) {
  if (tests.includes(false)) return false;
  const left = distinct(tests.filter((test) => !isTrue(test)).flatMap((test) => test.all ?? [test]));
  return left.length > 1 ? { all: left } : (left[0] ?? true);
}

function some(tests) {
  if (tests.includes(true)) return true;
  const left = distinct(tests.filter((test) => test !== false).flatMap((test) => test.any ?? [test]));
  const [first] = left;
  if (left.length > 1 && left.every((test) => test.is && test.option === first.option && test.end === first.end)) {
    return { ...first, is: [...new Set(left.flatMap((test) => test.is))] };
  }
  return left.length > 1 ? { any: left } : (first ?? false);
}

function opposite(test) {
  if (typeof test === "boolean") return !test;
  if (test.is?.length === 1 && typeof test.is[0] === "boolean") return { ...test, is: [!test.is[0]] };
  return test.not ?? { not: test };
}

function statement(text, from) {
  let end = from;
  for (;;) {
    while (end < text.length && text[end] !== "\n" && !"({[".includes(text[end])) {
      if (")}]".includes(text[end])) return text.slice(from, end);
      end++;
    }
    if (end >= text.length) return text.slice(from);
    if (text[end] !== "\n") {
      end = closing(text, end) + 1;
      continue;
    }
    const before = text.slice(from, end).trimEnd();
    if (before && !/(&&|\|\||[=,+(:?-]|\belse)$/.test(before) && !/^\s*(&&|\|\||\.|\?:|\?\.|else\b)/.test(text.slice(end))) {
      return text.slice(from, end);
    }
    end++;
  }
}

class World {
  constructor(root) {
    this.files = walk(root)
      .filter((path) => path.endsWith(".kt"))
      .map((path) => {
        const text = uncomment(readFileSync(path, "utf8"));
        return {
          path,
          text,
          home: text.match(/^package\s+([\w.]+)/m)?.[1] ?? "",
          imports: [...text.matchAll(/^import\s+([\w.*]+)(?:\s+as\s+(\w+))?/gm)].map(([, name, alias]) => ({ name, alias })),
        };
      });
    this.types = new Map();
    for (const file of this.files) for (const type of declared(file)) this.types.set(type.name, [...(this.types.get(type.name) ?? []), type]);
    this.objects = new Map();
    this.notes = [];
  }

  note(kind, scope, text) {
    this.notes.push({ kind, where: scope.type?.name ?? "", text: text.replace(/\s+/g, " ").trim().slice(0, 200) });
  }

  type(name, file) {
    const alias = file.imports.find((item) => item.alias === name)?.name;
    const known = this.types.get(alias ? alias.split(".").at(-1) : name) ?? [];
    const near = known.filter(
      (type) =>
        type.file === file ||
        type.file.home === file.home ||
        file.imports.some((item) => item.name === `${type.file.home}.${type.name}` || item.name === `${type.file.home}.*`)
    );
    return near[0] ?? (known.length === 1 ? known[0] : undefined);
  }

  add(container, nodes) {
    for (const node of nodes) {
      if (container.nodes.includes(node)) continue;
      if (node.home) node.home.nodes = node.home.nodes.filter((other) => other !== node);
      container.nodes.push(node);
      node.home = container;
    }
  }

  object(type) {
    if (!this.objects.has(type)) {
      const scope = new Scope(this, type);
      this.objects.set(type, scope);
      scope.build();
    }
    return this.objects.get(type);
  }
}

function declared(file) {
  const found = [];
  for (const match of file.text.matchAll(/\b(enum\s+class|class|object)\s+([A-Z]\w*)/g)) {
    let at = match.index + match[0].length;
    const generic = file.text.slice(at).match(/^\s*<[^>\n]*>/);
    if (generic) at += generic[0].length;
    const type = { file, name: match[2], single: match[1] === "object", listed: match[1].startsWith("enum"), params: [], at: match.index };
    const open = file.text.slice(at).match(/^\s*(?:(?:private|internal)\s+constructor\s*)?\(/);
    if (open) {
      const from = at + open[0].length - 1;
      const to = closing(file.text, from);
      type.params = split(file.text.slice(from + 1, to)).map((param) => {
        const [, held, name, kind, , value] = param.match(/^(?:@\w+\s+)*(?:(?:private|internal|protected|override|open|crossinline|noinline)\s+)*(va[lr]\s+)?(\w+)\s*:\s*((?:[^=]|=(?!\s))*?)\s*(=\s*(.+))?$/s) ?? [];
        return { name, held: Boolean(held), kind, value };
      });
      at = to + 1;
    }
    const parent = file.text.slice(at).match(/^\s*:\s*([\w.]+)(?:<[^>\n]*>)?\s*(\()?/);
    if (parent) {
      type.parent = parent[1].split(".").at(-1);
      at += parent[0].length;
      if (parent[2]) {
        const args = call(file.text, at - 1);
        const plain = closing(file.text, at - 1);
        type.given = { ...args, lambda: null };
        at = plain + 1;
      }
    }
    const body = file.text.slice(at).match(/^(?:\s*,\s*[\w.]+(?:<[^>\n]*>)?(?:\s+by\s+\w+)?)*\s*\{/);
    if (body) {
      type.open = at + body[0].length - 1;
      type.close = closing(file.text, type.open);
      type.body = file.text.slice(type.open + 1, type.close);
    }
    found.push(type);
  }
  return found;
}

class Scope {
  constructor(world, type, bound = {}) {
    Object.assign(this, { world, type, bound });
    this.self = { group: type.name, nodes: [], gates: [] };
    this.properties = new Map();
    this.layers = [];
  }

  build() {
    const lineage = [];
    for (let type = this.type; type && !lineage.includes(type); type = type.parent && this.world.type(type.parent, type.file)) lineage.push(type);
    this.layers = lineage;
    let given = null;
    const steps = [];
    for (const type of lineage) {
      if (given) this.bind(type, given, this);
      steps.unshift(type);
      given = type.given;
      if (type.parent === "Configurable" && given) {
        this.self.group = this.constant(given.loose[0] ?? given.named.name) ?? type.name;
        break;
      }
      if (type.parent === "Module") break;
    }
    for (const type of steps) {
      if (!type.body) continue;
      this.run(withoutBodies(type.body), type);
      if (!/\bflattenedValues\s*=/.test(type.body)) continue;
      this.flat = [...this.self.nodes];
      this.world.add(this.owner, this.flat);
    }
  }

  bind(type, { loose = [], named = {}, lambda = null }, from) {
    const rest = [...loose];
    type.params.forEach((param, index) => {
      const last = index === type.params.length - 1;
      const text = named[param.name] ?? rest.shift() ?? (last && lambda !== null ? `{${lambda}}` : undefined);
      if (text === param.name && from === this && param.name in this.bound) return;
      if (text !== undefined) this.bound[param.name] = { text, scope: from.scope ?? from, vars: from.vars };
      else if (param.value !== undefined && !(param.name in this.bound)) this.bound[param.name] = { text: param.value, scope: this };
    });
    if (lambda !== null && type.params.length && !(type.params.at(-1).name in this.bound && this.bound[type.params.at(-1).name].text === `{${lambda}}`)) {
      this.bound[type.params.at(-1).name] = { text: `{${lambda}}`, scope: from.scope ?? from, vars: from.vars };
    }
  }

  run(text, type, container = this.self, vars = {}) {
    EVENT.lastIndex = 0;
    let match;
    const pattern = new RegExp(EVENT.source, "g");
    while ((match = pattern.exec(text))) {
      const at = match.index + match[0].length;
      const found = match.groups;
      try {
        let end;
        if (found.property) end = this.property(text, at, found.property, container, vars, type);
        else if (found.own) end = this.act(text, at, found.own, container, container, vars);
        else if (found.target) end = this.outside(text, at, found, container, vars);
        else if (found.plus || found.added) this.add(container, this.items(found.plus ?? found.added, vars));
        else if (found.many) end = this.loop(text, at, found, container, vars);
        if (end) pattern.lastIndex = Math.max(end, pattern.lastIndex);
      } catch (error) {
        this.world.note("statement", this, `${match[0].trim()}: ${error.message}`);
      }
    }
  }

  loop(text, at, found, container, vars) {
    const open = text.lastIndexOf("{", at);
    const close = closing(text, open);
    for (const name of split(found.many)) this.run(text.slice(at, close), this.type, container, { ...vars, [found.each]: { node: this.node(name, vars) } });
    return close + 1;
  }

  property(text, from, name, container, vars, type) {
    let at = from;
    let shared = false;
    const lead = text.slice(at).match(/^(?:(shared)\s*\(\s*|\+\s*)/);
    if (lead) {
      shared = Boolean(lead[1]);
      at += lead[0].length;
    }
    const word = text.slice(at).match(/^((?:\w+\.)*)(\w+)\s*(\(|\{)?/);
    if (!word) return from;
    const [whole, path, last, bracket] = word;
    const holder = LOOSE[last] ? { nodes: [] } : path ? this.holder(path.slice(0, -1), vars) : container;
    if (bracket === "(" && holder && kindOf(last)) {
      const { node, end } = this.option(text, at + whole.length - 1, last, holder, vars);
      if (node) this.properties.set(name, node);
      return end;
    }
    if (bracket === "(" && last === "group" && !path) {
      const { node, end } = this.group(text, at + whole.length - 1, container, vars);
      this.properties.set(name, node);
      return end;
    }
    if (bracket === "(" && (path === "" || last === "create")) return this.instance(text, at, name, container, vars, type) ?? from;
    const linked = path && /^(setSupport|apply|also|describe|onChanged?|subjective)$/.test(last);
    const reference = (linked ? path.slice(0, -1) : `${path}${last}`).replace(/^super\./, "");
    if (linked || shared || lead || /Values?$/.test(last) || this.properties.has(reference)) {
      const node = this.node(reference, vars, true);
      if (node) {
        this.properties.set(name, node);
        if (shared) container.nodes.push(node);
        else if (lead) this.add(container, [node]);
        const { links, end } = chain(text, linked ? at + path.length - 1 : at + whole.length - (bracket ? 1 : 0));
        this.polish(node, links, vars);
        return end;
      }
    }
    return from;
  }

  option(text, open, word, container, vars, owner = this) {
    const { loose, named, lambda, end: after } = call(text, open);
    const { links, end } = chain(text, after);
    const kind = kindOf(word);
    const name = this.constant(named.name ?? loose[0], vars);
    if (typeof name !== "string") {
      this.world.note("name", this, text.slice(open - 20, after));
      return { node: null, end };
    }
    const node = { name, kind, gates: [] };
    const gate = lambda ?? named.isSupported?.replace(/^\{|\}$/g, "") ?? loose.slice(2).find((arg) => arg.startsWith("{"))?.slice(1, -1);
    if (gate !== undefined && gate !== null && gate !== "null") node.gates.push({ text: gate, scope: this, vars });
    if (/^gated/.test(word)) {
      if (named.modes) node.gates.push({ text: `mode in ${named.modes}`, scope: owner, vars: {} });
      else node.gates.push({ text: "enabledValue.isActive()", scope: owner, vars: {} });
    }
    try {
      this.fill(node, loose, named, vars);
    } catch (error) {
      this.world.note(error.message, this, `${name}: ${loose.join(", ")}`);
      if (!["block", "font", "key", "file"].includes(kind)) node.unread = true;
    }
    const suffix = [named.suffix, ...loose.slice(3)].map(string).find(Boolean);
    if (suffix) node.suffix = suffix;
    this.polish(node, links, vars);
    this.add(container, [node]);
    return { node, end };
  }

  fill(node, loose, named, vars) {
    const value = named.value ?? loose[1];
    const fail = (what) => {
      throw new Error(what);
    };
    const numeric = (text, what) => {
      const result = this.constant(text, vars);
      return typeof result === "number" ? result : fail(what);
    };
    const span = (text, what) => {
      const [body, scope] = this.raw(text, vars);
      const parts = split(body.replace(/^\((.*)\)$/s, "$1"), "..");
      if (parts.length !== 2) fail(what);
      return parts.map((part) => {
        const result = scope.constant(part);
        return typeof result === "number" ? result : fail(what);
      });
    };
    if (node.kind === "switch") {
      node.value = this.constant(value, vars);
      if (typeof node.value !== "boolean") fail("switch");
    } else if (node.kind === "whole" && /^Keyboard\.\w+$/.test(value)) {
      node.kind = "key";
    } else if (node.kind === "whole" || node.kind === "decimal") {
      node.value = numeric(value, "number");
      [node.min, node.max] = span(named.range ?? loose[2] ?? "0f..Float.MAX_VALUE", "limits");
    } else if (node.kind === "wholes" || node.kind === "decimals") {
      node.value = span(value, "range");
      [node.min, node.max] = span(named.range ?? loose[2] ?? "0f..Float.MAX_VALUE", "limits");
    } else if (node.kind === "choice") {
      node.choices = this.words(named.values ?? loose[1], vars) ?? fail("list");
      const chosen = named.value ?? loose[2];
      node.value = /(\.first\(\)|\[0\])$/.test(chosen) ? node.choices[0] : this.word(chosen, vars);
      if (!node.choices.includes(node.value)) fail("choice");
    } else if (node.kind === "choices") {
      node.choices = this.words(named.choices ?? named.registry ?? loose[1], vars) ?? fail("list");
      const chosen = named.default ?? loose[2];
      node.value = (chosen && !chosen.startsWith("{") && this.words(chosen, vars)) || [];
    } else if (node.kind === "color") {
      node.value = color(this.raw(value, vars)[0]) ?? fail("color");
      if (named.rainbow === "true" || loose[2] === "true") node.follow = true;
    } else if (node.kind === "text") {
      node.value = value ? (this.constant(value, vars) ?? "") : "";
    }
  }

  polish(node, links, vars) {
    for (const { name, args, lambda, raw = "" } of links) {
      if (name === "describe") node.about ??= sentence(raw) ?? undefined;
      else if (/^(hide|exclude)(WithState)?$/.test(name)) this.exclude(node, args, vars, name.startsWith("hide") ? "hidden" : "excluded");
      else if (name === "aliases") node.aliases = split(raw).map(string);
      else if (name === "setSupport" && lambda) node.gates.push({ text: lambda, scope: this, vars: { ...vars, it: constant(true) } });
      else if (name === "apply" && lambda) {
        const other = lambda.match(/\baliases\((.*?)\)/s);
        if (other) node.aliases = split(other[1]).map(string);
        if (/\bexcludeWithState\(/.test(lambda)) this.exclude(node, split(lambda.match(/excludeWithState\((.*?)\)/s)[1]), vars);
        if (/\bhide\(\)/.test(lambda)) node.hidden = true;
      }
    }
  }

  exclude(node, args, vars, mark = "excluded") {
    node[mark] = true;
    const state = args[0] ? this.constant(args[0], vars) : null;
    if (state !== null && state !== undefined) node.value = state;
  }

  instance(text, at, name, container, vars, type) {
    const head = text.slice(at).match(/^(\w+)(\.create)?\s*\(/);
    if (!head) return null;
    const [whole, word, many] = head;
    if (word === "group") return null;
    const open = at + whole.length - 1;
    const { loose, named, lambda, end: after } = call(text, open);
    const { links, end } = chain(text, after);
    if (/^ColorSettings(Integer|Float)$/.test(word)) return this.colors(word, many, { loose, named, lambda, links, end, name, vars }, container);
    if (word === "Configurable") {
      const node = { group: this.constant(loose[0], vars), nodes: [], gates: [] };
      if (typeof node.group !== "string") return null;
      this.properties.set(name, node);
      this.follow(node, null, links, container, vars);
      return end;
    }
    const made = this.world.type(word, type.file);
    if (!made || made.single || !this.holds(made)) return null;
    const scope = new Scope(this.world, made);
    scope.owner = container;
    scope.outer = this;
    scope.bind(made, { loose, named, lambda }, { scope: this, vars });
    scope.build();
    this.properties.set(name, scope);
    this.follow(scope.self, scope, links, container, vars);
    return end;
  }

  holds(type) {
    for (let each = type, step = 0; each && step < 6; step++) {
      if (CONTAINERS.has(each.name) || CONTAINERS.has(each.parent)) return true;
      if (each.params.some((param) => /^(Configurable|Module)$/.test(param.kind ?? "")) && new RegExp(`\\.${KIND}\\(`).test(each.body ?? "")) return true;
      each = each.parent && this.world.type(each.parent, each.file);
    }
    return false;
  }

  follow(node, scope, links, container, vars) {
    for (const { name, args, lambda } of links) {
      if (name === "also" && lambda) this.run(lambda, this.type, container, { ...vars, it: scope ? { scope } : { node } });
      else if (name === "apply" && lambda) {
        const inner = scope ?? this;
        inner.run(lambda, this.type, node, vars);
      } else if (scope) {
        const body = scope.layers.map((layer) => layer.body?.match(new RegExp(`\\bfun\\s+${name}\\([^)]*\\)\\s*=\\s*apply\\s*\\{([^}]*)\\}`))?.[1]).find(Boolean);
        for (const hidden of body?.matchAll(/(\w+)\.excludeWithState\(([^)]*)\)/g) ?? []) scope.exclude(scope.node(hidden[1], {}), split(hidden[2]), {});
      } else if (name === "setSupport" && lambda) node.gates.push({ text: lambda, scope: this, vars: { ...vars, it: constant(true) } });
      if (args?.length && name === "nestInto") this.nest(scope, args[0], container, vars);
    }
  }

  colors(word, many, { loose, named, lambda, links, end, name, vars }, container) {
    const title = this.constant(named.name ?? loose[1], vars) ?? "Color";
    const total = many ? (this.constant(named.colors ?? loose[2] ?? "MAX_GRADIENT_COLORS", vars) ?? 9) : 1;
    const base = named.applyMax === "true" || loose.includes("true") ? 255 : 0;
    const made = [];
    for (let step = 1; step <= total; step++) {
      const index = many ? step : undefined;
      const start =
        word === "ColorSettingsFloat"
          ? [1, 2, 0].map((rest) => ((index ?? 0) % 3 === rest ? 255 : 0))
          : [base, base, base];
      const node = { name: `${title}${index ?? (word === "ColorSettingsFloat" ? "Color" : "")}`, kind: "color", gates: [] };
      node.value = color(`Color(${start.join(", ")})`);
      if (lambda) node.gates.push({ text: lambda, scope: this, vars: { ...vars, it: constant(step) } });
      for (const link of links) {
        if (link.name !== "with") continue;
        const parts = { r: 0, g: 1, b: 2, a: 3 };
        const next = node.value.slice(1).match(/../g).map((part) => parseInt(part, 16));
        split(link.raw).forEach((arg, position) => {
          const pair = arg.match(/^([rgba])\s*=\s*(\d+)$/);
          if (pair) next[parts[pair[1]]] = Number(pair[2]);
          else if (/^\d+$/.test(arg)) next[position] = Number(arg);
          else (color(arg)?.slice(1).match(/../g) ?? []).forEach((part, channel) => (next[channel] = parseInt(part, 16)));
        });
        node.value = color(`Color(${next.join(", ")})`);
      }
      made.push(node);
    }
    this.add(container, made);
    this.properties.set(name, made[0]);
    return end;
  }

  group(text, open, container, vars) {
    const { loose, end: after } = call(text, open);
    const { links, end } = chain(text, after);
    const parent = string(loose[0]) === null ? this.node(loose.shift(), vars) : container;
    const node = { group: string(loose.shift()), nodes: [], gates: [] };
    this.move(container, node, loose);
    this.add(parent, [node]);
    this.follow(node, null, links, container, vars);
    return { node, end };
  }

  outside(text, at, { target, method }, container, vars) {
    if (text[at] === "{") {
      if (method !== "setSupport") return at;
      const close = closing(text, at);
      const node = this.node(target, vars, true);
      if (node) node.gates.push({ text: text.slice(at + 1, close), scope: this, vars: { ...vars, it: constant(true) } });
      return close + 1;
    }
    if (method === "excludeWithState") {
      const { loose, end } = call(text, at);
      const node = this.node(target, vars, true);
      if (node) this.exclude(node, loose, vars);
      return end;
    }
    if (method === "nestInto") {
      const { loose, end } = call(text, at);
      this.nest(this.scoped(target, vars), loose[0], container, vars);
      return end;
    }
    const holder = this.holder(target, vars);
    if (!holder) return at;
    if (kindOf(method)) return this.option(text, at, method, holder, vars).end;
    return this.act(text, at, method, holder, container, vars);
  }

  holder(name, vars) {
    if (!/^\w+$/.test(name)) return null;
    const bound = this.bound[name];
    const found = bound?.text === "this" ? this.owner : bound ? bound.scope.node(bound.text, bound.vars ?? {}, true) : this.node(name, vars, true);
    return found?.nodes ? found : null;
  }

  act(text, at, method, holder, container, vars) {
    if (method === "setSupport") {
      const close = closing(text, at);
      if (text[at] === "{") holder.gates.push({ text: text.slice(at + 1, close), scope: this, vars: { ...vars, it: constant(true) } });
      return close + 1;
    }
    if (text[at] !== "(") return at;
    if (method === "group") return this.group(text, at, holder, vars).end;
    const { loose, end } = call(text, at);
    if (method === "moveValues") this.move(container, this.node(loose[0], vars), loose.slice(1));
    else if (loose[0] !== "flattenedValues" && loose[0] !== "colors") {
      const kind = loose[0]?.match(new RegExp(`^(${KIND})\\s*\\(`));
      if (kind) this.option(loose[0], kind[0].length - 1, kind[1], holder, vars);
      else for (const arg of loose) this.add(holder, this.items(arg, vars));
    }
    return end;
  }

  nest(scope, text, container, vars) {
    const inner = text.match(/^group\s*(?=\()/);
    const parent = inner ? this.group(text, inner[0].length, container, vars).node : this.node(text, vars);
    if (scope.flat) {
      this.add(scope.self, scope.flat.filter((node) => !node.excluded));
    }
    this.add(parent, [scope.self]);
  }

  add(container, nodes) {
    this.world.add(container, nodes);
  }

  move(container, group, names) {
    for (const text of names) {
      const name = string(text)?.toLowerCase();
      for (const node of container.nodes.filter((item) => item.name?.toLowerCase() === name || item.aliases?.some((alias) => alias?.toLowerCase() === name))) {
        container.nodes = container.nodes.filter((other) => other !== node);
        if (!group.nodes.includes(node)) group.nodes.push(node);
        node.home = group;
      }
    }
  }

  items(text, vars) {
    const source = text.trim();
    const listed = source.match(/^listOf\s*\(/);
    if (listed) return call(source, listed[0].length - 1).loose.flatMap((arg) => this.items(arg, vars));
    const inside = source.match(/^(\w+)\.values$/);
    if (inside) return this.scoped(inside[1], vars).self.nodes.slice();
    const node = this.node(source, vars, true);
    if (!node) {
      this.world.note("items", this, source);
      return [];
    }
    return [node];
  }

  scoped(name, vars) {
    const held = vars[name] ?? this.properties.get(name);
    if (held?.scope instanceof Scope && !held.text) return held.scope;
    if (held instanceof Scope) return held;
    const type = this.world.type(name, this.type.file);
    if (type?.single) return this.world.object(type);
    throw new Error(`no scope ${name}`);
  }

  node(text, vars = {}, quiet = false) {
    try {
      const found = this.evaluate(expression(text), vars);
      if (found.option) return found.option;
      if (found.node) return found.node;
      if (found.scope) return found.scope.self;
    } catch (error) {
      if (!quiet) throw error;
      return null;
    }
    if (quiet) return null;
    throw new Error(`no node ${text}`);
  }

  raw(text, vars = {}) {
    let source = text.trim();
    let scope = this;
    for (let step = 0; step < 8 && /^\w+$/.test(source) && number(source) === null; step++) {
      const bound = scope.bound[source];
      const next = bound ?? scope.definition(source);
      if (!next) break;
      source = next.text.trim();
      scope = next.scope;
    }
    return [source, scope];
  }

  constant(text, vars = {}) {
    if (text === undefined || text === null) return null;
    const plain = string(text) ?? number(text);
    if (plain !== null) return plain;
    const template = text.trim().match(/^"((?:[^"\\]|\\.)*)"$/s);
    if (template) {
      const parts = template[1].replace(/\$\{(\w+)\}|\$(\w+)/g, (whole, long, short) => this.constant(long ?? short, vars) ?? whole);
      return /\$/.test(parts) ? null : parts;
    }
    try {
      const found = this.evaluate(expression(text), vars);
      if ("constant" in found) return found.constant;
      if (found.option && "value" in found.option) return found.option.value;
    } catch {
      return null;
    }
    return null;
  }

  word(text, vars) {
    const known = this.constant(text, vars);
    if (typeof known === "string") return known;
    const [, owner, name, member] = text.trim().match(/^(?:(\w+)\.)?(\w+)(?:\.(\w+))?$/) ?? [];
    const listed = owner && this.world.type(owner, this.type.file);
    if (listed?.listed) return entries(listed).find((entry) => entry.name === name)?.word ?? null;
    return name && !member ? (this.named(name) ?? null) : null;
  }

  named(name, file = this.type.file) {
    const type = this.world.type(name, file);
    if (!type) return undefined;
    const own = type.body?.match(/\boverride\s+val\s+(?:modeName|name|displayName)\b[^=\n]*=\s*("[^"\n]*")/);
    return string(own?.[1]) ?? string(type.given?.loose[0]) ?? undefined;
  }

  words(text, vars) {
    const source = text.trim();
    const sum = split(source, "+");
    if (sum.length > 1) {
      const lists = sum.map((part) => this.words(part, vars) ?? (this.word(part, vars) !== null ? [this.word(part, vars)] : null));
      return lists.includes(null) ? null : lists.flat();
    }
    const cut = source.match(/^(.*?)\.(copyOf|toTypedArray|toList|toSet|asList|modeNames|sortedArray|distinct)\(\)$/s);
    if (cut) return this.words(cut[1], vars);
    const kept = source.match(/^(.*)\.filter\s*\{\s*it\s*!=\s*("[^"]*")\s*\}$/s);
    if (kept) return this.words(kept[1], vars)?.filter((word) => word !== string(kept[2])) ?? null;
    const mapped = source.match(/^(.*)\.map\s*(?:\{\s*it\.\w+\s*\}|\(\s*\w+::\w+\s*\))$/s);
    if (mapped) return this.words(mapped[1], vars);
    const listed = source.match(/^(?:(\w+)\.)?(?:entries|values\(\))$/);
    const type = listed && (listed[1] ? this.world.type(listed[1], this.type.file) : this.type);
    if (type?.listed) return entries(type).map((entry) => entry.word);
    const literal = source.match(/^(arrayOf|listOf|setOf|linkedSetOf|emptySet|emptyArray|mapOf|linkedMapOf)(?:<[^>]*>)?\s*\(/);
    if (literal) {
      const { loose } = call(source, literal[0].length - 1);
      const words = loose.map((part) => this.word(part.split(/\s+to\s+/)[0].replace(/\(\)$/, ""), vars));
      return words.includes(null) ? null : words;
    }
    const held = source.replace(/\.keys$/, "").match(/^(?:(\w+)\.)?(\w+)$/);
    if (!held) return null;
    const [, owner, name] = held;
    const home = owner && this.world.type(owner, this.type.file);
    const scope = home ? new Scope(this.world, home) : this;
    if (home) scope.layers = [home];
    const next = this.bound[name] ?? scope.definition(name);
    return next ? next.scope.words(next.text, {}) : null;
  }

  definition(name) {
    const patterns = [
      new RegExp(`\\bva[lr]\\s+${escaped(name)}\\b\\s*(?::[^=\\n]*?)?\\s*get\\(\\)\\s*=\\s*`),
      new RegExp(`\\bva[lr]\\s+${escaped(name)}\\b\\s*(?::[^=\\n]*?)?=(?!=)\\s*`),
      new RegExp(`\\bfun\\s+${escaped(name)}\\s*\\(([^)]*)\\)\\s*(?::\\s*[\\w<>?]+)?\\s*=\\s*`),
      new RegExp(`\\bva[lr]\\s+${escaped(name)}\\b\\s*(?::[^=\\n]*?)?\\s*get\\(\\)\\s*\\{\\s*return\\s+`),
      new RegExp(`\\bfun\\s+${escaped(name)}\\s*\\(([^)]*)\\)\\s*(?::\\s*[\\w<>?]+)?\\s*\\{\\s*return\\s+`),
    ];
    const places = [...this.layers.map((layer) => layer.body), ...this.layers.map((layer) => layer.file.text)].filter(Boolean);
    for (const place of places) {
      for (const pattern of patterns) {
        const match = place.match(pattern);
        if (match) return { text: statement(place, match.index + match[0].length), scope: this, params: match[1] };
      }
    }
    for (const layer of this.layers) {
      const from = layer.file.imports.find((item) => item.name.endsWith(`.${name}`));
      if (!from) continue;
      const home = from.name.replace(".Companion.", ".").split(".").at(-2);
      const place = this.world.files.find((file) => from.name.startsWith(`${file.home}.`) && new RegExp(`\\b(?:object|class|interface)\\s+${home}\\b`).test(file.text));
      const match = place?.text.match(patterns[1]);
      if (match) return { text: statement(place.text, match.index + match[0].length), scope: this };
    }
    return null;
  }

  evaluate(tree, vars = {}, depth = 0) {
    if (depth > 24) throw new Error("too deep");
    const next = (part) => this.evaluate(part, vars, depth + 1);
    switch (tree.type) {
      case "value":
        return constant(tree.value);
      case "minus": {
        const value = next(tree.of);
        if (typeof value.constant !== "number") throw new Error("minus");
        return constant(-value.constant);
      }
      case "not":
        return { test: opposite(this.truth(next(tree.of))) };
      case "if": {
        const test = this.truth(next(tree.test));
        if (typeof test === "boolean") return next(test ? tree.yes : tree.no);
        const yes = this.truth(next(tree.yes));
        const no = this.truth(next(tree.no));
        return { test: some([every([test, yes]), every([opposite(test), no])]) };
      }
      case "name":
        return this.lookup(tree.name, vars, depth);
      case "member":
        return this.member(next(tree.of), tree, vars, depth);
      case "call":
        return this.invoke(tree, vars, depth);
      case "binary":
        return this.binary(tree, next);
      default:
        throw new Error(`unknown ${tree.type}`);
    }
  }

  lookup(name, vars, depth) {
    if (name in vars) return vars[name];
    if (name === "null") return constant(null);
    if (name === "this" || name.startsWith("this@")) return { scope: this };
    const bound = this.bound[name];
    if (bound) {
      if (bound.text === "this") return { node: this.owner };
      if (bound.text.startsWith("{")) return { lambda: bound };
      return bound.scope.evaluate(expression(bound.text), bound.vars ?? {}, depth + 1);
    }
    const held = this.properties.get(name);
    if (held instanceof Scope) return { scope: held };
    if (held) return held.kind ? { option: held } : { node: held };
    const known = this.definition(name);
    if (known && known.params === undefined) return this.evaluate(expression(known.text), {}, depth + 1);
    if (name === "mc") return { game: true };
    const type = this.world.type(name, this.type.file);
    if (type?.single) return { scope: this.world.object(type) };
    if (type?.listed) return { listed: type };
    if (this.outer) return this.outer.lookup(name, vars, depth + 1);
    throw new Error(`unknown ${name}`);
  }

  member(left, { name }, vars, depth) {
    if (left.scope) return left.scope.lookup(name, {}, depth + 1);
    if (left.game) return name === "isKeyDown" ? constant(false) : left;
    if (left.listed) {
      const entry = entries(left.listed).find((item) => item.name === name);
      if (entry) return constant(entry.word);
    }
    if (left.option) {
      const own = [...this.world.types.values()].flat().find((type) => type.listed && [this, this.outer].some((scope) => scope?.type.file === type.file) && new RegExp(`\\bval\\s+${name}\\b`).test(type.body));
      const same = own?.body.match(new RegExp(`\\bval\\s+${name}\\b[^=]*get\\(\\)\\s*=\\s*this\\s*==\\s*(\\w+)`));
      if (same) return { test: { option: left.option, is: [entries(own).find((entry) => entry.name === same[1]).word] } };
      if (name === "value") return left;
      if (/^(start|first)$/.test(name)) return { ...left, end: 0 };
      if (/^(endInclusive|last)$/.test(name)) return { ...left, end: 1 };
    }
    throw new Error(`unknown .${name}`);
  }

  invoke(tree, vars, depth) {
    const args = () => tree.args.map((arg) => this.evaluate(arg, vars, depth + 1));
    if (tree.of.type === "name") {
      const { name } = tree.of;
      if (/^(arrayOf|setOf|listOf)$/.test(name)) return { list: args().map((item) => item.constant) };
      const bound = this.bound[name];
      if (bound) return this.lambda(bound, args(), depth);
      return this.apply(name, args(), depth);
    }
    if (tree.of.type !== "member") throw new Error("unknown call");
    const { name } = tree.of;
    const left = this.evaluate(tree.of.of, vars, depth + 1);
    if (left.scope) return left.scope.apply(name, args(), depth);
    if (left.listed && args().length === 1) return args()[0];
    if (name === "invoke") return left.constant === null ? left : this.lambda(left.lambda, args(), depth);
    if (left.option) {
      const { option } = left;
      if (name === "get" || name === "lowercase") return left;
      if (name === "isActive") return { test: every([this.truth(left), { support: option }]) };
      if (name === "isSupported") return { test: { support: option } };
      if (name === "equals") return { test: this.equal(left, args()[0], true) };
      if (name === "isNotBlank" || name === "isNotEmpty") return { test: { not: { option, is: [""] } } };
      if (name === "contains" || name === "isSelected") {
        const word = args()[0].constant;
        if (option.kind === "choices") return { test: { option, has: word } };
        if (option.choices) return { test: { option, is: option.choices.filter((choice) => choice.toLowerCase().includes(String(word).toLowerCase())) } };
      }
      if (/^(startsWith|endsWith)$/.test(name) && option.choices) {
        const word = args()[0].constant;
        return { test: { option, is: option.choices.filter((choice) => choice[name](word)) } };
      }
    }
    if (typeof left.constant === "number" && /^coerceAt(Least|Most)$/.test(name)) {
      return constant(Math[name === "coerceAtLeast" ? "max" : "min"](left.constant, args()[0].constant));
    }
    throw new Error(`unknown .${name}()`);
  }

  lambda(bound, args, depth) {
    if (!bound?.text) throw new Error("no lambda");
    if (bound.text === "null") return constant(null);
    const text = bound.text.replace(/^\{|\}$/g, "");
    return bound.scope.evaluate(expression(text), { ...bound.vars, ...(args.length ? { it: args[0] } : {}) }, depth + 1);
  }

  apply(name, args, depth) {
    const known = this.definition(name);
    if (known?.params === undefined) throw new Error(`unknown ${name}()`);
    const vars = Object.fromEntries(split(known.params).map((param, index) => [param.split(":")[0].trim(), args[index]]));
    return this.evaluate(expression(known.text), vars, depth + 1);
  }

  binary({ operator, left, right }, next) {
    if (operator === "?:") {
      const value = next(left);
      return value.constant === null ? next(right) : value;
    }
    if (operator === "&&" || operator === "||") {
      const sides = [];
      let failed;
      for (const side of [left, right]) {
        try {
          sides.push(this.truth(next(side)));
          if (sides.at(-1) === (operator === "||")) return { test: sides.at(-1) };
        } catch (error) {
          failed = error;
        }
      }
      if (!sides.length) throw failed;
      if (failed) this.world.note("half", this, failed.message);
      return { test: (operator === "&&" ? every : some)(sides) };
    }
    const [a, b] = [next(left), next(right)];
    if (operator === "==" || operator === "!=") {
      const test = this.equal(a, b);
      return { test: operator === "==" ? test : opposite(test) };
    }
    if (operator === "in" || operator === "!in") {
      let test;
      if (a.option && b.list) test = { option: a.option, is: b.list };
      else if (b.option && "constant" in a) test = { option: b.option, has: a.constant };
      else if (b.list && "constant" in a) test = b.list.includes(a.constant);
      else throw new Error("in");
      return { test: operator === "in" ? test : opposite(test) };
    }
    if (typeof a.constant === "number" && typeof b.constant === "number") {
      const [x, y] = [a.constant, b.constant];
      const results = { "+": x + y, "-": x - y, "*": x * y, "/": x / y };
      if (operator in results) return constant(results[operator]);
      return { test: { "<": x < y, ">": x > y, "<=": x <= y, ">=": x >= y }[operator] };
    }
    const names = { ">": "above", ">=": "from", "<": "below", "<=": "upTo" };
    const flipped = { ">": "below", ">=": "upTo", "<": "above", "<=": "from" };
    if (a.option && typeof b.constant === "number" && names[operator]) return { test: this.sized(a, names[operator], b.constant) };
    if (b.option && typeof a.constant === "number" && names[operator]) return { test: this.sized(b, flipped[operator], a.constant) };
    throw new Error(`cannot ${operator}`);
  }

  sized({ option, end }, word, value) {
    return { option, ...(end === undefined ? {} : { end }), [word]: value };
  }

  equal(a, b, loose = false) {
    if ("constant" in a && "constant" in b) return a.constant === b.constant;
    const [side, other] = a.option ? [a, b] : [b, a];
    if (!side.option || !("constant" in other)) throw new Error("cannot compare");
    let value = other.constant;
    if (loose && side.option.choices) value = side.option.choices.find((choice) => choice.toLowerCase() === String(value).toLowerCase()) ?? value;
    return { option: side.option, ...(side.end === undefined ? {} : { end: side.end }), is: [value] };
  }

  truth(value) {
    if (typeof value.constant === "boolean") return value.constant;
    if (value.test !== undefined) return value.test;
    if (value.option?.kind === "switch") return { option: value.option, is: [true] };
    if (value.lambda) return this.truth(this.lambda(value.lambda, [], 0));
    throw new Error("not a condition");
  }
}

function entries(type) {
  const head = split(type.body.split(";")[0]);
  const place = Math.max(0, type.params.findIndex((param) => /^String$/.test(param.kind ?? "")));
  return head.flatMap((part) => {
    const match = part.match(/^([A-Z]\w*)\s*(\()?/);
    if (!match) return [];
    const word = match[2] ? string(call(part, match[0].length - 1).loose[place]) : match[1];
    return [{ name: match[1], word: word ?? match[1] }];
  });
}

const DOMAINS = [
  ["Visuals", /color|alpha|rainbow|font|shadow|outline|glow|render|visual|texture|width|height|size|scale/],
  ["Timing", /delay|duration|cooldown|timeout|tick|speed|cps|interval|fade|time/],
  ["Range", /range|distance|radius|reach|fov|angle/],
  ["Movement", /motion|jump|strafe|sprint|sneak|ground|air|velocity|horizontal|vertical|yaw|pitch/],
  ["Conditions", /^only|^ignore|^check|^require|condition|whitelist|blacklist|target|enemy|friend|team/],
  ["Behavior", /mode|type|style|method|algorithm/],
];
const domain = (name) => DOMAINS.find(([, words]) => words.test(name.toLowerCase()))?.[0] ?? "General";

function organize(nodes) {
  if (nodes.length < 3 || nodes.some((node) => node.group)) return nodes;
  const buckets = new Map();
  for (const node of nodes) buckets.set(domain(node.name), [...(buckets.get(domain(node.name)) ?? []), node]);
  const groups = [...buckets].filter(([name, list]) => name !== "General" && list.length > 1);
  const placed = new Set(groups.flatMap(([, list]) => list));
  const rest = nodes.filter((node) => !placed.has(node));
  const general = rest.length > 1 || !groups.length;
  if (general) groups.push(["General", rest]);
  groups.sort(([, a], [, b]) => nodes.indexOf(a[0]) - nodes.indexOf(b[0]));
  return [...(general ? [] : rest), ...groups.map(([group, list]) => ({ group, nodes: list, gates: [] }))];
}

export function readOptions(root) {
  const world = new World(root);
  const modules = new Map();
  for (const file of world.files) {
    for (const type of declared(file)) {
      if (!type.single || !/^(Module|ChartRecorderModule)$/.test(type.parent ?? "")) continue;
      const name = string(type.given.named.name ?? type.given.loose[0]);
      const known = world.types.get(type.name).find((other) => other.file === file && other.at === type.at);
      modules.set(name, world.object(known));
    }
  }
  const result = {};
  for (const [name, scope] of modules) result[name] = write(world, scope);
  return { modules: result, notes: world.notes };
}

function write(world, scope) {
  const shown = new Map();
  const seen = new Set();
  const visible = (nodes) =>
    nodes.flatMap((node) => {
      if (node.hidden || node.excluded || node.unread || seen.has(node)) return [];
      seen.add(node);
      if (!node.group) return [node];
      const inside = visible(node.nodes);
      return inside.length ? [{ ...node, nodes: inside }] : [];
    });
  const tree = visible(organize(scope.self.nodes.filter((node) => !node.excluded)));
  const flat = (nodes, path = "") =>
    nodes.forEach((node) => {
      if (node.group) return flat(node.nodes, node.group);
      const taken = [...shown.values()].includes(node.name);
      shown.set(node, taken ? `${path}/${node.name}` : node.name);
    });
  flat(tree);
  const settle = (test) => {
    if (typeof test === "boolean") return test;
    if (test.all) return every(test.all.map(settle));
    if (test.any) return some(test.any.map(settle));
    if (test.not) return opposite(settle(test.not));
    if (test.support) return gate(test.support);
    const { option, ...rest } = test;
    if (shown.has(option)) return { option: shown.get(option), ...rest };
    return holds(option.value, rest);
  };
  const gate = (node) => {
    const tests = [];
    for (const { text, scope: from, vars } of node.gates) {
      try {
        tests.push(settle(from.truth(from.evaluate(expression(text), vars))));
      } catch (error) {
        world.note("condition", scope, `${node.name ?? node.group}: ${text} (${error.message})`);
      }
    }
    return every(tests);
  };
  const print = (nodes) =>
    nodes.flatMap((node) => {
      const when = gate(node);
      if (when === false) return [];
      const rule = when === true ? {} : { when };
      if (node.group) {
        const options = print(node.nodes);
        return options.length ? [{ group: node.group, ...rule, options }] : [];
      }
      const { name, kind, value, min, max, choices, suffix, about, follow } = node;
      const key = shown.get(node);
      const limit = (number) => (number === undefined || Number.isFinite(number) ? number : undefined);
      return [{ name, ...(key === name ? {} : { key }), kind, value, min: limit(min), max: limit(max), choices, suffix, follow, about, ...rule }];
    });
  return print(tree);
}

export function holds(value, { end, is, has, above, from, below, upTo }) {
  const actual = end === undefined ? value : value[end];
  if (is) return is.includes(actual);
  if (has !== undefined) return actual.includes(has);
  if (above !== undefined) return actual > above;
  if (from !== undefined) return actual >= from;
  if (below !== undefined) return actual < below;
  return actual <= upTo;
}
