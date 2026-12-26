import { RAD, clamp } from "./math";

type Star = { from: number[]; way: number[]; speed: number; length: number; age: number; life: number };

export function createStars() {
  const stars: (Star | null)[] = [null, null, null, null];
  const heads = new Float32Array(16);
  const tails = new Float32Array(16);
  let shower = 0;
  let next = 180 + Math.random() * 240;

  const add = (azimuth = Math.random() * 360, height = 20 + Math.random() * 50) => {
    const free = stars.indexOf(null);
    if (free < 0) return;
    const [az, el] = [azimuth * RAD, height * RAD];
    const from = [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)];
    const east = [Math.cos(az), 0, Math.sin(az)];
    const up = [-east[2] * from[1], east[2] * from[0] - east[0] * from[2], east[0] * from[1]];
    let angle = (-60 - Math.random() * 60) * RAD;
    if (Math.random() < 0.5) angle = Math.PI - angle;
    stars[free] = {
      from,
      way: from.map((_, i) => Math.cos(angle) * east[i] + Math.sin(angle) * up[i]),
      speed: (28 + Math.random() * 22) * RAD,
      length: (5 + Math.random() * 8) * RAD,
      age: 0,
      life: 0.45 + Math.random() * 0.6,
    };
  };

  const chance = (dt: number) => {
    next -= dt;
    if (next <= 0) {
      shower = 25;
      next = 240 + Math.random() * 360;
    }
    shower = Math.max(0, shower - dt);
    if (Math.random() < 0.09 * (shower > 0 ? 7 : 1) * dt) add();
  };

  const step = (dt: number) => {
    stars.forEach((star, i) => {
      if (star) star.age += dt;
      if (!star || star.age >= star.life) {
        stars[i] = null;
        heads.set([0, 1, 0, 0], i * 4);
        tails.set([1, 0, 0, 0.1], i * 4);
        return;
      }
      const run = star.speed * star.age;
      const [c, s] = [Math.cos(run), Math.sin(run)];
      const part = star.age / star.life;
      const end = Math.max(0, (part - 0.55) / 0.45);
      const light = Math.min(1, part * 8) * (1 - end * end * (3 - 2 * end));
      heads.set([...star.from.map((v, k) => v * c + star.way[k] * s), light], i * 4);
      tails.set([...star.way.map((v, k) => v * c - star.from[k] * s), clamp(run, 0.01, star.length)], i * 4);
    });
  };

  step(0);
  return {
    heads,
    tails,
    add,
    chance,
    step,
    get flying() {
      return stars.some(Boolean);
    },
  };
}
