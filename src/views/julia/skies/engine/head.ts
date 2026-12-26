import type { Sky } from "../catalog";
import { RAD, around, clamp, lerp, smooth } from "./math";

type View = Sky["view"];

const GLIDE = 1.1;
const NUDGE = 0.22;
const FOLLOW = 8;
const REACH = 16;
const SWING = 15;
const PERIOD = 44;
const LOWEST = -70;
const HIGHEST = 90;
const FASTEST = 260;

const tilted = (pitch: number) => clamp(pitch, LOWEST, HIGHEST);

export function createHead(start: View) {
  let view = { ...start };
  let base = { ...start };
  let glide: { from: View; to: View; part: number; time: number } | null = null;
  let chase: View | null = null;
  let speed = [0, 0];
  let held = false;
  let touched = false;
  let clock = 0;

  const go = (to: View, time: number, cut: boolean) => {
    speed = [0, 0];
    clock = 0;
    chase = null;
    base = to;
    glide = cut ? null : { from: view, to, part: 0, time };
    if (cut) view = { ...to };
  };

  const near = (to: View): View => ({ ...to, yaw: view.yaw + around(to.yaw - view.yaw) });

  const roam = (dt: number) => {
    clock += dt;
    const ramp = smooth(0, 7, clock);
    const turn = (clock / PERIOD) * Math.PI * 2;
    view.yaw = base.yaw + ramp * Math.sin(turn) * SWING;
    view.pitch = base.pitch - ramp * (1 - Math.cos(turn * 1.7)) * 1.3;
  };

  return {
    get view(): Readonly<View> {
      return view;
    },
    aim(to: View, cut: boolean) {
      go(near(to), GLIDE, cut);
    },
    follow(to: View, cut: boolean) {
      const from = view;
      go(near(to), 0, true);
      if (!cut) [chase, view] = [view, from];
    },
    nudge(yaw: number, pitch: number, cut: boolean) {
      touched = true;
      const from = glide?.to ?? view;
      const reach = (value: number, now: number) => clamp(value, now - REACH, now + REACH);
      const to = {
        fov: from.fov,
        yaw: reach(from.yaw + yaw, view.yaw),
        pitch: tilted(reach(from.pitch + pitch, view.pitch)),
      };
      go(to, NUDGE, cut);
      return to.yaw;
    },
    grab() {
      held = true;
      touched = true;
      glide = null;
      chase = null;
      speed = [0, 0];
    },
    drag(x: number, y: number, dt: number) {
      const size = (2 * Math.tan((view.fov * RAD) / 2)) / RAD;
      const way = [(-x * size) / Math.max(0.4, Math.cos(view.pitch * RAD)), y * size];
      view.yaw += way[0];
      view.pitch = tilted(view.pitch + way[1]);
      speed = way.map((value, i) =>
        lerp(speed[i], clamp(value / Math.max(dt, 0.008), -FASTEST, FASTEST), 0.45)
      );
    },
    drop(slide: boolean) {
      held = false;
      if (!slide) speed = [0, 0];
    },
    step(dt: number, free: boolean): boolean {
      if (glide) {
        glide.part = Math.min(1, glide.part + dt / glide.time);
        const { from, to, part } = glide;
        const eased = smooth(0, 1, part);
        view = {
          yaw: from.yaw + (to.yaw - from.yaw) * eased,
          pitch: lerp(from.pitch, to.pitch, eased),
          fov: lerp(from.fov, to.fov, eased),
        };
        if (part === 1) glide = null;
        return true;
      }
      if (chase) {
        const part = 1 - Math.exp(-dt * FOLLOW);
        view = {
          yaw: lerp(view.yaw, chase.yaw, part),
          pitch: lerp(view.pitch, chase.pitch, part),
          fov: lerp(view.fov, chase.fov, part),
        };
        if (Math.hypot(chase.yaw - view.yaw, chase.pitch - view.pitch) < 0.05) {
          view = chase;
          chase = null;
        }
        return true;
      }
      if (held) return false;
      if (Math.hypot(...speed) > 0.4) {
        view.yaw += speed[0] * dt;
        view.pitch = tilted(view.pitch + speed[1] * dt);
        speed = speed.map((value) => value * Math.exp(-dt * 4.2));
        return true;
      }
      if (free && !touched) roam(dt);
      return false;
    },
  };
}
