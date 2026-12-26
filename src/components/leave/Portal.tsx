"use client";

import { useEffect, useRef } from "react";
import { calm, isOn } from "@/gui/store";

const BLOCK = 16;
const FRAME_MS = 66;
const TURNS = 1.7;
const ARMS = [
  { at: 0, lag: 0 },
  { at: BLOCK / 2, lag: 2.5 },
];
const STONE = ["#0b0712", "#140d20", "#1e1430", "#2f2049", "#4b3673", "#7058a3"];

function dice(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const roll = dice(23);
const near = (value: number) => (((value + BLOCK * 1.5) % BLOCK) - BLOCK / 2) / (BLOCK / 2);

const POINTS = Array.from({ length: BLOCK * BLOCK }, (_, index) => ({
  grain: roll() * 0.14,
  arms: ARMS.map(({ at, lag }) => {
    const x = near((index % BLOCK) + 0.5 - at);
    const y = near(Math.floor(index / BLOCK) + 0.5 - at);
    const far = x * x + y * y;
    return { turn: Math.atan2(y, x) - far * 5.5 + lag, fade: 1 / (1 + far) };
  }),
}));

function swirl(pixels: ImageData, seconds: number) {
  POINTS.forEach(({ grain, arms }, index) => {
    let light = grain;
    for (const { turn, fade } of arms) light += (Math.sin(turn + seconds * TURNS) + 1) * 0.42 * fade;
    const over = light - 0.7;
    pixels.data.fill(over > 0 ? 255 : 0, index * 4, index * 4 + 3);
    pixels.data[index * 4 + 3] = over > 0 ? Math.min(150, over * 300) : Math.min(170, -over * 330);
  });
}

function stone(context: CanvasRenderingContext2D, left: number, top: number, seed: number) {
  const next = dice(seed);
  const patch = (ink: string, most: number) => {
    const wide = 1 + Math.floor(next() * most);
    const tall = 1 + Math.floor(next() * most);
    context.fillStyle = ink;
    context.fillRect(
      left + Math.floor(next() * (BLOCK - wide + 1)),
      top + Math.floor(next() * (BLOCK - tall + 1)),
      wide,
      tall
    );
  };
  context.fillStyle = STONE[1];
  context.fillRect(left, top, BLOCK, BLOCK);
  for (let count = 0; count < 9; count++) patch(STONE[2], 5);
  for (let count = 0; count < 7; count++) patch(STONE[0], 4);
  for (let count = 0; count < 6; count++) patch(STONE[3], 3);
  for (let count = 0; count < 4; count++) patch(STONE[4], 2);
  patch(STONE[5], 1);
}

export function Portal({ framed = false }: { framed?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [wide, tall, edge] = framed ? [4, 5, 1] : [3, 2, 0];

  useEffect(() => {
    const context = ref.current?.getContext("2d");
    const tile = document.createElement("canvas");
    tile.width = BLOCK;
    tile.height = BLOCK;
    const ink = tile.getContext("2d");
    if (!context || !ink) return;
    const pixels = ink.createImageData(BLOCK, BLOCK);

    const paint = (seconds: number) => {
      swirl(pixels, seconds);
      ink.putImageData(pixels, 0, 0);
      for (let x = 0; x < wide; x++) {
        for (let y = 0; y < tall; y++) {
          if (x < edge || y < edge || x >= wide - edge || y >= tall - edge) continue;
          context.clearRect(x * BLOCK, y * BLOCK, BLOCK, BLOCK);
          context.drawImage(tile, x * BLOCK, y * BLOCK);
        }
      }
    };

    for (let block = 0; edge && block < wide * tall; block++) {
      const x = block % wide;
      const y = Math.floor(block / wide);
      if (x && y && x < wide - 1 && y < tall - 1) continue;
      stone(context, x * BLOCK, y * BLOCK, 97 + block * 31);
    }
    paint(0);
    if (calm() || isOn("Freeze")) return;

    let last = 0;
    let frame = requestAnimationFrame(function draw(now) {
      frame = requestAnimationFrame(draw);
      if (now - last < FRAME_MS) return;
      last = now;
      paint(now / 1000);
    });
    return () => cancelAnimationFrame(frame);
  }, [wide, tall, edge]);

  return <canvas ref={ref} width={wide * BLOCK} height={tall * BLOCK} aria-hidden="true" />;
}
