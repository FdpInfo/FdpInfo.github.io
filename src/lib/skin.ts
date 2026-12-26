const SIZE = 64;
const NAME = /^\w{1,16}$/;
const SERVICE = "https://mc-heads.net/skin/";
const PATIENCE = 9000;

export const LAYERS = ["head", "body", "rightArm", "leftArm", "rightLeg", "leftLeg"] as const;

export type Layer = (typeof LAYERS)[number];

export type Skin = { url: string; slim: boolean; layers: readonly Layer[] };

const LEFT_LIMBS = [
  [4, 16, 4, 4, 20, 48],
  [8, 16, 4, 4, 24, 48],
  [8, 20, 4, 12, 16, 52],
  [4, 20, 4, 12, 20, 52],
  [0, 20, 4, 12, 24, 52],
  [12, 20, 4, 12, 28, 52],
  [44, 16, 4, 4, 36, 48],
  [48, 16, 4, 4, 40, 48],
  [48, 20, 4, 12, 32, 52],
  [44, 20, 4, 12, 36, 52],
  [40, 20, 4, 12, 40, 52],
  [52, 20, 4, 12, 44, 52],
] as const;

const OUTER: Record<Layer, readonly [number, number, number, number]> = {
  head: [32, 0, 32, 16],
  body: [16, 32, 24, 16],
  rightArm: [40, 32, 16, 16],
  leftArm: [48, 48, 16, 16],
  rightLeg: [0, 32, 16, 16],
  leftLeg: [0, 48, 16, 16],
};

function picture(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const timer = window.setTimeout(() => {
      image.src = "";
      reject(new Error("The skin took too long"));
    }, PATIENCE);
    image.crossOrigin = "anonymous";
    image.onload = () => {
      window.clearTimeout(timer);
      resolve(image);
    };
    image.onerror = () => {
      window.clearTimeout(timer);
      reject(new Error("No skin with this name"));
    };
    image.src = url;
  });
}

export function isPlayerName(name: string): boolean {
  return NAME.test(name);
}

export async function skinOf(name: string): Promise<Skin> {
  const image = await picture(SERVICE + name);
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  const scale = image.naturalWidth / SIZE;
  const legacy = image.naturalHeight * 2 === image.naturalWidth;
  context.imageSmoothingEnabled = false;
  context.drawImage(image, 0, 0, SIZE, legacy ? SIZE / 2 : SIZE);
  if (legacy) {
    for (const [x, y, width, height, toX, toY] of LEFT_LIMBS) {
      context.save();
      context.translate(toX + width, toY);
      context.scale(-1, 1);
      context.drawImage(image, x * scale, y * scale, width * scale, height * scale, 0, 0, width, height);
      context.restore();
    }
  }
  const solid = (x: number, y: number, width: number, height: number) => {
    const { data } = context.getImageData(x, y, width, height);
    let count = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 127) count++;
    return count / (width * height);
  };
  if (legacy && solid(...OUTER.head) === 1) context.clearRect(...OUTER.head);
  return {
    url: canvas.toDataURL(),
    slim: !legacy && solid(54, 20, 2, 12) === 0,
    layers: LAYERS.filter((layer) => solid(...OUTER[layer]) > 0),
  };
}
