const RADIAN = Math.PI / 180;

export class Matrix {
  readonly cells = new Float32Array(16);

  constructor() {
    this.clear();
  }

  clear(): this {
    this.cells.fill(0);
    for (const cell of [0, 5, 10, 15]) this.cells[cell] = 1;
    return this;
  }

  move(x: number, y: number, z: number): this {
    const m = this.cells;
    for (let row = 0; row < 4; row += 1) {
      m[12 + row] += m[row] * x + m[4 + row] * y + m[8 + row] * z;
    }
    return this;
  }

  scale(by: number): this {
    for (let cell = 0; cell < 12; cell += 1) this.cells[cell] *= by;
    return this;
  }

  turn(degrees: number, x: number, y: number, z: number): this {
    const length = Math.hypot(x, y, z);
    if (!length) return this;
    const [u, v, w] = [x / length, y / length, z / length];
    const cos = Math.cos(degrees * RADIAN);
    const sin = Math.sin(degrees * RADIAN);
    const rest = 1 - cos;
    const by = [
      [u * u * rest + cos, u * v * rest + w * sin, u * w * rest - v * sin],
      [u * v * rest - w * sin, v * v * rest + cos, v * w * rest + u * sin],
      [u * w * rest + v * sin, v * w * rest - u * sin, w * w * rest + cos],
    ];
    const old = this.cells.slice(0, 12);
    by.forEach((part, column) => {
      for (let row = 0; row < 4; row += 1) {
        this.cells[column * 4 + row] =
          old[row] * part[0] + old[4 + row] * part[1] + old[8 + row] * part[2];
      }
    });
    return this;
  }
}

export function lens(fov: number, aspect: number, near: number, far: number): Float32Array {
  const close = 1 / Math.tan((fov / 2) * RADIAN);
  const cells = new Float32Array(16);
  cells[0] = close / aspect;
  cells[5] = close;
  cells[10] = (far + near) / (near - far);
  cells[11] = -1;
  cells[14] = (2 * far * near) / (near - far);
  return cells;
}
