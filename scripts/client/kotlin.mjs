const PAIRS = { "(": ")", "{": "}", "[": "]" };

function quoted(text, at) {
  if (text.startsWith('"""', at)) {
    const end = text.indexOf('"""', at + 3);
    return end < 0 ? text.length : end + 3;
  }
  if (text[at] === "'") {
    const letter = text.slice(at, at + 10).match(/^'(?:\\u[0-9a-fA-F]{4}|\\.|[^'\\])'/);
    return letter ? at + letter[0].length : at;
  }
  if (text[at] !== '"') return at;
  let end = at + 1;
  while (end < text.length && text[end] !== '"') {
    if (text[end] === "\\") end += 2;
    else if (text.startsWith("${", end)) end = closing(text, end + 1) + 1;
    else end++;
  }
  return end + 1;
}

const blank = (text) => text.replace(/[^\n]/g, " ");

export function uncomment(text) {
  let result = "";
  for (let i = 0; i < text.length; ) {
    const next = quoted(text, i);
    if (next > i) {
      result += text.slice(i, next);
      i = next;
    } else if (text.startsWith("//", i) || text.startsWith("/*", i)) {
      const line = text[i + 1] === "/";
      const found = text.indexOf(line ? "\n" : "*/", i + 2);
      const end = found < 0 ? text.length : found + (line ? 0 : 2);
      result += blank(text.slice(i, end));
      i = end;
    } else result += text[i++];
  }
  return result;
}

export function closing(text, open) {
  const stack = [];
  for (let i = open; i < text.length; i++) {
    const next = quoted(text, i);
    if (next > i) {
      i = next - 1;
      continue;
    }
    if (PAIRS[text[i]]) stack.push(PAIRS[text[i]]);
    else if (text[i] === stack.at(-1)) {
      stack.pop();
      if (!stack.length) return i;
    }
  }
  throw new Error(`Unclosed block: ${text.slice(open, open + 60)}`);
}

export function split(text, separator = ",") {
  const parts = [];
  let from = 0;
  for (let i = 0; i < text.length; i++) {
    const next = quoted(text, i);
    if (next > i) {
      i = next - 1;
      continue;
    }
    if (PAIRS[text[i]]) i = closing(text, i);
    else if (text.startsWith(separator, i)) {
      parts.push(text.slice(from, i));
      i += separator.length - 1;
      from = i + 1;
    }
  }
  parts.push(text.slice(from));
  return parts.map((part) => part.trim()).filter((part, index) => part || index < parts.length - 1);
}

export function withoutBodies(text) {
  let result = text;
  for (const match of text.matchAll(/\b(?:fun\s[^={}]*?(?:=\s*apply\s*)?|(?:handler|loopHandler|loopSequence|sequenceHandler)\b[^{}]*?|by\s+lazy\s*)\{/g)) {
    const open = match.index + match[0].length - 1;
    if (result[open] !== "{") continue;
    const close = closing(text, open);
    result = result.slice(0, open + 1) + blank(text.slice(open + 1, close)) + result.slice(close);
  }
  return result;
}

export function call(text, open) {
  const close = closing(text, open);
  const args = split(text.slice(open + 1, close));
  const named = {};
  const loose = [];
  for (const arg of args) {
    const pair = arg.match(/^(\w+)\s*=(?!=)\s*(.+)$/s);
    if (pair) named[pair[1]] = pair[2];
    else loose.push(arg);
  }
  let end = close + 1;
  let lambda = null;
  const tail = text.slice(end).match(/^\s*\{/);
  if (tail) {
    const brace = end + tail[0].length - 1;
    const last = closing(text, brace);
    lambda = text.slice(brace + 1, last);
    end = last + 1;
  }
  return { named, loose, lambda, end };
}

export function chain(text, from) {
  const links = [];
  let end = from;
  for (;;) {
    const next = text.slice(end).match(/^\s*(?:\)\s*)?\.(\w+)\s*([({])/);
    if (!next) return { links, end };
    const at = end + next[0].length - 1;
    if (next[2] === "(") {
      const { loose, lambda, end: last } = call(text, at);
      links.push({ name: next[1], args: loose, lambda, raw: text.slice(at + 1, closing(text, at)) });
      end = last;
    } else {
      const last = closing(text, at);
      links.push({ name: next[1], args: [], lambda: text.slice(at + 1, last) });
      end = last + 1;
    }
  }
}

const escapes = { n: " ", t: " ", '"': '"', "\\": "\\", $: "$", "'": "'" };
const plain = (text) =>
  text
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/\\(.)/g, (whole, letter) => escapes[letter] ?? whole);

export function string(text) {
  const match = text?.trim().match(/^"((?:[^"\\]|\\.)*)"$/s);
  return match && !/(^|[^\\])\$[{\w]/.test(match[1]) ? plain(match[1]) : null;
}

export function sentence(text) {
  const parts = split(text, "+").map(string);
  return parts.includes(null) ? null : parts.join("").replace(/\s+/g, " ").trim();
}

export function number(text) {
  const value = text?.trim().replace(/_/g, "").replace(/\.(toInt|toFloat|toDouble|toLong)\(\)$/, "");
  if (/^-?(\d+(\.\d+)?|\.\d+)[fFLdD]?$/.test(value ?? "")) return parseFloat(value);
  if (/^-?0x[0-9a-fA-F]+$/.test(value ?? "")) return parseInt(value);
  if (/^(Int|Float|Long|Double)\.MAX_VALUE$/.test(value ?? "")) return Infinity;
  return null;
}

const byte = (value) => Math.max(0, Math.min(255, value)).toString(16).padStart(2, "0");
const hex = (parts) => `#${parts.map(byte).join("")}`;
const NAMED = {
  white: [255, 255, 255], black: [0, 0, 0], red: [255, 0, 0], green: [0, 255, 0], blue: [0, 0, 255],
  cyan: [0, 255, 255], yellow: [255, 255, 0], orange: [255, 200, 0], pink: [255, 175, 175],
  magenta: [255, 0, 255], gray: [128, 128, 128], light_gray: [192, 192, 192], dark_gray: [64, 64, 64],
};

export function color(text) {
  const source = text.trim().replace(/^java\.awt\./, "");
  const faded = source.match(/^(.+)\.withAlpha\((\d+)\)$/s);
  if (faded) {
    const base = color(faded[1]);
    return base && `${base.slice(0, 7)}${byte(Number(faded[2]))}`;
  }
  const word = source.match(/^(?:Color\.)?([A-Za-z_]+)(?:\.rgb)?$/);
  if (word) {
    const known = NAMED[word[1].toLowerCase().replace(/^(light|dark)gray$/, "$1_gray")];
    return known ? hex([...known, 255]) : null;
  }
  const made = source.match(/^Color\((.*)\)(?:\.rgb)?$/s);
  const values = made ? split(made[1]).map((part) => (/^(true|false)$/.test(part) ? part === "true" : number(part))) : [number(source)];
  if (values.some((value) => value === null)) return null;
  if (values.length >= 3) return hex([...values, 255].slice(0, 4));
  const packed = values[0] >>> 0;
  return hex([(packed >> 16) & 255, (packed >> 8) & 255, packed & 255, values[1] || !made ? packed >>> 24 : 255]);
}

const TOKEN =
  /\s*("(?:[^"\\]|\\.)*"|\d[\d_]*(?:\.\d+)?[fFLdD]?|\.\d+[fF]?|!in\b|\?\.|\?:|&&|\|\||[=!<>]=|\.\.|::|[-+*/%!<>().,{}[\]:=]|[A-Za-z_]\w*(?:@\w+)?)/y;

function tokens(text) {
  const found = [];
  TOKEN.lastIndex = 0;
  while (TOKEN.lastIndex < text.length) {
    const from = TOKEN.lastIndex;
    const match = TOKEN.exec(text);
    if (!match) {
      if (!text.slice(from).trim()) break;
      throw new Error(`Unexpected ${text.slice(from, from + 20)}`);
    }
    found.push(match[1]);
  }
  return found;
}

const LEVELS = [["||"], ["&&"], ["==", "!="], ["<", ">", "<=", ">=", "in", "!in"], ["?:"], [".."], ["+", "-"], ["*", "/", "%"]];

export function expression(text) {
  const list = tokens(text);
  let at = 0;
  const take = (token) => {
    if (list[at] !== token) throw new Error(`Expected ${token} in ${text.trim().slice(0, 80)}`);
    at++;
  };
  const args = (end) => {
    const values = [];
    while (list[at] !== end) {
      if (/^\w+$/.test(list[at]) && list[at + 1] === "=") at += 2;
      values.push(binary(0));
      if (list[at] === ",") at++;
    }
    at++;
    return values;
  };
  const branch = () => {
    if (list[at] !== "{") return binary(0);
    at++;
    const inside = binary(0);
    take("}");
    return inside;
  };
  const primary = () => {
    const token = list[at++];
    if (token === undefined) throw new Error("Empty expression");
    if (token === "(") {
      const inside = binary(0);
      take(")");
      return inside;
    }
    if (token === "if") {
      take("(");
      const test = binary(0);
      take(")");
      const yes = branch();
      take("else");
      return { type: "if", test, yes, no: branch() };
    }
    if (token[0] === '"') return { type: "value", value: string(token) };
    if (token === "true" || token === "false") return { type: "value", value: token === "true" };
    if (token === "null") return { type: "value", value: null };
    if (/^[.\d]/.test(token)) return { type: "value", value: number(token) };
    if (/^[A-Za-z_]/.test(token) && !/^(when|fun|val|var|is|as)$/.test(token)) return { type: "name", name: token };
    throw new Error(`Unexpected ${token}`);
  };
  const unary = () => {
    if (list[at] === "!") {
      at++;
      return { type: "not", of: unary() };
    }
    if (list[at] === "-") {
      at++;
      return { type: "minus", of: unary() };
    }
    let left = primary();
    for (;;) {
      if (list[at] === "." || list[at] === "?.") {
        left = { type: "member", of: left, name: list[at + 1] };
        at += 2;
      } else if (list[at] === "::") {
        left = { type: "reference", name: list[at + 1] };
        at += 2;
      } else if (list[at] === "(") {
        at++;
        left = { type: "call", of: left, args: args(")") };
      } else if (list[at] === "{") {
        const lambda = [];
        let depth = 0;
        do {
          if (list[at] === "{") depth++;
          if (list[at] === "}") depth--;
          lambda.push(list[at++]);
        } while (depth);
        left = { type: "call", of: left, args: [], lambda: lambda.slice(1, -1).join(" ") };
      } else return left;
    }
  };
  const binary = (level) => {
    if (level === LEVELS.length) return unary();
    let left = binary(level + 1);
    while (LEVELS[level].includes(list[at])) {
      const operator = list[at++];
      left = { type: "binary", operator, left, right: binary(level + 1) };
    }
    return left;
  };
  const result = binary(0);
  if (at < list.length) throw new Error(`Unexpected ${list[at]} in ${text.trim().slice(0, 80)}`);
  return result;
}
