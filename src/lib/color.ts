export type Hsva = { h: number; s: number; v: number; a: number };

const byte = (value: number) =>
  Math.round(value * 255)
    .toString(16)
    .padStart(2, "0");

export function toHsva(code: string): Hsva {
  const [r, g, b, a = 1] = (code.slice(1).match(/../g) ?? []).map((part) => parseInt(part, 16) / 255);
  const v = Math.max(r, g, b);
  const range = v - Math.min(r, g, b);
  let h = 0;
  if (range) {
    if (v === r) h = ((g - b) / range + 6) % 6;
    else if (v === g) h = (b - r) / range + 2;
    else h = (r - g) / range + 4;
  }
  return { h: h / 6, s: v ? range / v : 0, v, a };
}

export function toCode({ h, s, v, a }: Hsva): string {
  const part = (shift: number) => {
    const place = (shift + h * 6) % 6;
    return v - v * s * Math.max(0, Math.min(place, 4 - place, 1));
  };
  return `#${byte(part(5))}${byte(part(3))}${byte(part(1))}${byte(a)}`;
}

export function readCode(text: string, opacity: string): string | null {
  const code = text.trim().replace(/^#/, "").toLowerCase();
  if (!/^[\da-f]+$/.test(code)) return null;
  if (code.length === 3) return `#${code.replace(/./g, "$&$&")}${opacity}`;
  if (code.length === 6) return `#${code}${opacity}`;
  return code.length === 8 ? `#${code}` : null;
}
