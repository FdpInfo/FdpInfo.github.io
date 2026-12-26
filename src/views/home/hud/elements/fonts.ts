import { asset } from "@/lib/asset";
import type { Font } from "../types";

export type Face = {
  family: string;
  weight: number;
  size: number;
  base: number;
  height: number;
  lift: number;
  unit: number;
  widths: string;
  spacing: string;
  shadow: "black" | "dark" | "soft";
};

const REST = "var(--font-gui), sans-serif";
const OUTFIT = {
  family: `"HUD Outfit", ${REST}`,
  lift: 0.87,
  unit: 4,
  spacing: "0",
  shadow: "black",
} as const;
const INTER = { family: REST, weight: 500, lift: 0.864, unit: 4, shadow: "black" } as const;

const SIZE_35 = { size: 8.75, base: 6, height: 10 };
const SIZE_40 = { size: 10, base: 7.25, height: 11 };

export const SEMI_35: Face = {
  ...OUTFIT,
  ...SIZE_35,
  weight: 600,
  widths: "/27>=?@1229<2826?5;;=;<;;<12<<<9AA>@B==CB2:A<FBD>D?;>@AKA@=464893==9=<7=<11;1F<<==786;:C;:8434;",
};

export const SEMI_40: Face = {
  ...OUTFIT,
  ...SIZE_40,
  weight: 600,
  widths: "03:C?BC244<?4:58B6>=@>?=>?33>>><GEACF@?GE3=D?JEGAHB?ADDPDC?686:<4??<?>9?>11=2J>>??9:8==F==;545>",
};

const REGULAR_35: Face = {
  ...OUTFIT,
  ...SIZE_35,
  weight: 400,
  widths: "/16?<@?0339;2836@4:;=;;:;;12;;;:CA>@B=<DA19?<EAD=E><?A@J@?<4648:2=<9=:6<;0090F;;<=675::B::7323;",
};

export const REGULAR_40: Face = {
  ...OUTFIT,
  ...SIZE_40,
  weight: 400,
  widths: "038A@BB155<=3;38C6>>@=?<>?33====FEACE?>GD2<B>IDH@IA>ADDODB@585:=3??;?=7?>12<1J>?@?996<<F<=:545>",
};

const REGULAR_45: Face = {
  ...OUTFIT,
  size: 11.25,
  base: 8.5,
  height: 13,
  weight: 400,
  widths: "14:DBEF366>@5=6:E8@@B@B?AB44AAA?IFDGICBKH4?FANHKDLE@DFGTGFC8:7<?5CC>CA:BA12?2OABCC;;9??J??<657@",
};

export const SMALL: Face = {
  ...INTER,
  size: 7.5,
  base: 4.75,
  height: 8,
  spacing: "-0.036em",
  widths: "//3:;@;/227;05/2;59:;::8:://;;;6D<;<<98=</7:7A<>:>:;:<<C;<;22365689898299//8/A999937288?888222:",
};

export const BIG: Face = { ...SMALL, size: 18, base: 14.75, height: 20, spacing: "-0.02em" };

export const TITLE: Face = {
  ...INTER,
  size: 10,
  base: 7,
  height: 11,
  weight: 400,
  spacing: "-0.049em",
  widths: "226??E?056;@2925?9>??>?=>?22@?@:J@@BB>>CC2<?=HDC?C???C@J?@?65598:<?<?=6>=/0<0H=>>>6;5=<F<<;546?",
};

export const LINE: Face = {
  ...INTER,
  size: 8.75,
  base: 5.75,
  height: 9,
  weight: 400,
  spacing: "-0.039em",
  widths: "115<=B=.448=1613<7;<=;;:;;10>=>8G==??;;@@08=:D@@<@<==@>F<=;434767:<:<;3<;//90D;;<<484;9A999323=",
};

export const INTER_15: Face = {
  ...INTER,
  size: 7.5,
  base: 4.5,
  height: 5,
  unit: 2,
  spacing: "-0.052em",
  shadow: "soft",
  widths: ",,-1141+--/1,.,-1.01111011,,111/621321033,01053303111326121---/./01010-11++0*50011-/-0/4000---1",
};

export const INTER_13: Face = {
  ...INTER,
  size: 6.5,
  base: 3.5,
  height: 4,
  unit: 2,
  spacing: "-0.064em",
  shadow: "soft",
  widths: ",+-0020*,,.0+.+,0-//000/00++000.40011//11+/0/311010/0114000,,,.-..0.0/,0/*+/*3//00,.+//2///,,,0",
};

export const PIXEL: Face = {
  family: `"HUD Pixel", ${REST}`,
  weight: 400,
  size: 8,
  base: 7,
  height: 9,
  lift: 0.875,
  unit: 1,
  spacing: "0",
  shadow: "dark",
  widths: ",*-....+---.*.*...........**-.-./........,.................,.,..+.....-..*.-+.......,......-*-/",
};

const CHOICES: Record<string, Face> = {
  "Minecraft Font -1": PIXEL,
  "Outfit Regular 35": REGULAR_35,
  "Outfit Regular 40": REGULAR_40,
  "Outfit Regular 45": REGULAR_45,
  "Outfit Semibold 35": SEMI_35,
  "Outfit Semibold 40": SEMI_40,
};

export const FONTS: readonly { value: Font; label: string }[] = Object.keys(CHOICES).map((key) => {
  const [, fontName, size] = /^(.+) (-?\d+)$/.exec(key)!;
  const fontSize = Number(size);
  return {
    value: { fontName, fontSize },
    label: fontSize < 0 ? fontName.replace(" Font", "") : `${fontName} - ${fontSize}`,
  };
});

export function faceOf({ fontName, fontSize }: Font): Face {
  return CHOICES[`${fontName} ${fontSize}`] ?? (fontSize < 38 ? SEMI_35 : SEMI_40);
}

const PIXEL_WIDE: Record<string, number> = { "❤": 7, "×": 6, "…": 6, "°": 5, "⚠": 8, "»": 6, "•": 3 };

let canvas: CanvasRenderingContext2D | null | undefined;

function other(face: Face, letter: string): number {
  if (face === PIXEL && letter in PIXEL_WIDE) return PIXEL_WIDE[letter];
  canvas ??= typeof document === "undefined" ? null : document.createElement("canvas").getContext("2d");
  const size = face.size * face.unit;
  if (!canvas) return Math.round(size * 0.6);
  canvas.font = `${face.weight} ${size}px ${face.family.replace(REST, "sans-serif")}`;
  return Math.round(canvas.measureText(letter).width);
}

function advance(face: Face, letter: string): number {
  const plain = letter.normalize("NFD")[0];
  const code = face.widths.charCodeAt(plain.charCodeAt(0) - 32);
  return code ? code - 40 : other(face, letter);
}

type Run = { text: string; code: string };

export function runs(text: string): Run[] {
  return text.split("§").map((part, index) => ({
    text: index ? part.slice(1) : part,
    code: index ? part.slice(0, 1).toLowerCase() : "",
  }));
}

export function wide(face: Face, text: string): number {
  let sum = 0;
  let bold = 0;
  for (const run of runs(text)) {
    if (run.code) bold = run.code === "l" ? 1 : 0;
    for (const letter of run.text) sum += advance(face, letter) + bold;
  }
  return Math.floor(sum / face.unit);
}

const FILES = [
  ["HUD Outfit", "400", "outfit-400"],
  ["HUD Outfit", "600", "outfit-600"],
  ["HUD Pixel", "400", "pixel"],
] as const;

let loading: Promise<unknown> | undefined;

export function ready(): Promise<unknown> {
  if (typeof document === "undefined") return Promise.resolve();
  loading ??= Promise.allSettled(
    FILES.map(async ([family, weight, file]) => {
      const font = new FontFace(family, `url(${asset(`/media/hud/${file}.woff2`)})`, { weight });
      document.fonts.add(await font.load());
    })
  );
  return loading;
}
