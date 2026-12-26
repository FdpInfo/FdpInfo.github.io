import type { Matrix } from "./matrix";

export type Held = {
  mode: string;
  odd: boolean;
  speed: number;
  depth: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  turnX: number;
  turnY: number;
  turnZ: number;
  spins: boolean;
  spinMode: string;
  spinSpeed: number;
};

const AXES: Record<string, readonly [number, number, number]> = {
  Straight: [0, 1, 0],
  Forward: [1, 1, 0],
  Uh: [1, 0, 1],
};

export function spinning({ spins, spinMode }: Held): boolean {
  return spins && spinMode in AXES;
}

export function swingTime({ speed }: Held): number {
  return Math.min(20, Math.max(2, Math.round(2 + (20 - speed) * 0.9))) * 50;
}

export class Spin {
  private angle = 0;

  step(hand: Matrix, held: Held, frames: number) {
    if (!spinning(held)) return;
    hand.turn(this.angle, ...AXES[held.spinMode]);
    this.angle += (1 + held.spinSpeed) * frames;
    if (this.angle > 360) this.angle = 0;
  }
}

function hold(hand: Matrix, swing: number) {
  const twist = Math.sin(swing * swing * Math.PI);
  const bend = Math.sin(Math.sqrt(swing) * Math.PI);
  hand
    .move(0.56, -0.52, -0.72)
    .turn(45, 0, 1, 0)
    .turn(-20 * twist, 0, 1, 0)
    .turn(-20 * bend, 0, 0, 1)
    .turn(-80 * bend, 1, 0, 0)
    .scale(0.4);
}

function guard(hand: Matrix) {
  hand.turn(30, 0, 1, 0).turn(-80, 1, 0, 0).turn(60, 0, 1, 0);
}

function swinging(hand: Matrix, held: Held, swing: number) {
  if (!held.odd) {
    const root = Math.sqrt(swing) * Math.PI;
    hand.move(
      -0.4 * Math.sin(root),
      0.2 * Math.sin(root * 2),
      -0.2 * Math.sin(swing * Math.PI)
    );
  }
  hold(hand, swing);
}

function blocking(hand: Matrix, held: Held, swing: number, spin: () => void) {
  const bend = Math.sin(Math.sqrt(swing) * Math.PI);
  const grip = (at: number) => {
    hold(hand, at);
    spin();
  };
  const block = () => {
    guard(hand.move(-0.5, 0.2, 0));
    spin();
  };

  switch (held.mode) {
    case "OneSeven":
      grip(swing);
      block();
      hand.move(-0.5, 0.2, 0);
      return spin();
    case "Old":
      grip(swing);
      block();
      return spin();
    case "NewPushdown":
      hand.move(held.turnX - 0.08, held.turnY + 0.12, held.turnZ);
      grip(0);
      hand.turn(-32.5 * bend, bend / 2, 1, 4).turn(-60 * bend, 1, bend / 3, 0);
      return block();
    case "Helium":
      grip(0);
      hand.turn(-55 * bend, 1, 0, 0);
      block();
      return spin();
    case "Argon":
      grip(swing);
      hand
        .turn(5, -bend, 0, 100)
        .turn(50 * bend, 200, -bend / 2, 0)
        .move(0, 0.3, 0);
      block();
      return spin();
    case "Cesium":
      grip(0);
      hand
        .turn(-0.5 * bend, bend / 2, 0, 4)
        .turn(-30 * bend, 0, 1, 0)
        .turn(-10 * bend, 1, bend / 10, 0)
        .move(0, 0.2, 0);
      return spin();
    case "Sulfur":
      grip(0);
      hand
        .turn(-30 * bend, bend / 10, Math.cos(Math.sqrt(swing) * Math.PI) / 10, 0)
        .move(bend / 1.5, 0.2, 0);
      block();
      return spin();
    default:
      hand
        .move(0.56, -0.52, -0.5)
        .turn(45.5, 0, 1, 0)
        .scale(0.32)
        .turn((-125 / 1.75) * bend, 3.95, 0.35, 8)
        .turn(-35 * bend, 0, bend / 100, -10)
        .move(-1, 0.6, 0);
      guard(hand);
      hand.move(0.05, 0.35, 0.4);
      return spin();
  }
}

export function pose(
  hand: Matrix,
  held: Held,
  swing: number,
  blocks: boolean,
  spin: () => void
) {
  hand
    .clear()
    .move(held.x, held.y, held.depth + held.z)
    .turn(held.turnX, 1, 0, 0)
    .turn(held.turnY, 0, 1, 0)
    .turn(held.turnZ, 0, 0, 1)
    .scale(held.scale);
  if (blocks) blocking(hand, held, swing, spin);
  else swinging(hand, held, swing);
  hand
    .scale(2)
    .move(0, 0.25, 0.125)
    .turn(-135, 0, 1, 0)
    .turn(25, 0, 0, 1)
    .scale(0.85)
    .move(-0.5, -0.5, -0.5);
}
