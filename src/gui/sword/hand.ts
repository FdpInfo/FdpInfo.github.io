import { onSight } from "@/lib/sight";
import { program } from "../gl";
import { calm, isOn } from "../store";
import { lens, Matrix } from "./matrix";
import { STRIDE, swordMesh } from "./mesh";
import { pose, Spin, spinning, swingTime, type Held } from "./poses";

const VERTEX = `
attribute vec3 at, face, paint;
uniform mat4 lens, place;
uniform vec3 first, second;
varying vec3 tint;
void main() {
  vec3 turned = normalize((place * vec4(face, 0.)).xyz);
  float above = max(0., dot(turned, normalize(vec3(.2, 1., -.7))));
  float ahead = max(0., dot(turned, normalize(vec3(-.2, 1., .7))));
  tint = (first * paint.x + second * paint.y + paint.z) * min(1., .4 + .6 * (above + ahead));
  gl_Position = lens * place * vec4(at, 1.);
}`;

const FRAGMENT = `
precision mediump float;
varying vec3 tint;
void main() {
  gl_FragColor = vec4(tint, 1.);
}`;

const FRAME = 1000 / 60;
const PAUSE = 320;
const FIRST = 5;
const AGAIN = 3;

export type Hand = {
  wear: (held: Held) => void;
  block: (blocks: boolean) => void;
  hit: () => void;
  draw: () => void;
  stop: () => void;
};

export function holdSword(canvas: HTMLCanvasElement, start: Held): Hand | null {
  const gl = canvas.getContext("webgl", { antialias: true, powerPreference: "low-power" });
  const made = gl && program(gl, VERTEX, FRAGMENT, "at");
  if (!gl || !made) return null;

  const mesh = swordMesh();
  const place = new Matrix();
  const spin = new Spin();
  const where = (name: string) => gl.getUniformLocation(made, name);
  const uniforms = {
    lens: where("lens"),
    place: where("place"),
    first: where("first"),
    second: where("second"),
  };
  let held = start;
  let blocks = true;
  let left = calm() || isOn("Freeze") ? 0 : FIRST;
  let next = 0;
  let began = 0;
  let last = 0;
  let frame = 0;
  let seen = false;
  let alive = true;

  gl.useProgram(made);
  gl.enable(gl.DEPTH_TEST);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  ["at", "face", "paint"].forEach((name, index) => {
    const spot = gl.getAttribLocation(made, name);
    gl.enableVertexAttribArray(spot);
    gl.vertexAttribPointer(spot, 3, gl.FLOAT, false, STRIDE * 4, index * 12);
  });

  const color = (name: string) => {
    const value = getComputedStyle(canvas).getPropertyValue(name).trim();
    const parts = /^#[\da-f]{6}/i.test(value)
      ? [1, 3, 5].map((index) => parseInt(value.slice(index, index + 2), 16))
      : (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
    return parts.length === 3 ? parts.map((part) => part / 255) : [1, 1, 1];
  };

  const paint = (now: number) => {
    const frames = last ? Math.min(4, (now - last) / FRAME) : 0;
    const part = began ? (now - began) / swingTime(held) : 0;
    const swing = Math.min(1, Math.max(0, part));
    last = now;
    pose(place, held, swing, blocks, () => spin.step(place, held, frames));
    gl.uniformMatrix4fv(uniforms.place, false, place.cells);
    gl.uniform3fv(uniforms.first, color("--c1"));
    gl.uniform3fv(uniforms.second, color("--c2"));
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, mesh.length / STRIDE);
  };

  const moving = () =>
    began > 0 || left > 0 || (blocks && spinning(held) && !calm() && !isOn("Freeze"));

  const step = (now: number) => {
    frame = 0;
    if (!alive || !seen) return;
    if (began && now - began >= swingTime(held)) {
      began = 0;
      next = now + PAUSE;
    }
    if (!began && left > 0 && now >= next) {
      began = now;
      left -= 1;
    }
    paint(now);
    if (moving()) frame = requestAnimationFrame(step);
    else last = 0;
  };

  const draw = () => {
    if (alive && seen && !frame) frame = requestAnimationFrame(step);
  };

  const size = new ResizeObserver(() => {
    const sharp = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * sharp));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * sharp));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniformMatrix4fv(uniforms.lens, false, lens(70, canvas.width / canvas.height, 0.05, 400));
    draw();
  });
  const lost = (event: Event) => {
    event.preventDefault();
    alive = false;
    canvas.hidden = true;
  };

  size.observe(canvas);
  const forget = onSight(canvas, ({ isIntersecting }) => {
    seen = isIntersecting;
    last = 0;
    draw();
  });
  canvas.addEventListener("webglcontextlost", lost);

  return {
    wear(now) {
      held = now;
      if (!calm() && !isOn("Freeze")) left = Math.max(left, AGAIN);
      draw();
    },
    block(now) {
      blocks = now;
      draw();
    },
    hit() {
      const now = performance.now();
      left = 0;
      if (!began || now - began >= swingTime(held) / 2) began = now;
      draw();
    },
    draw,
    stop() {
      alive = false;
      cancelAnimationFrame(frame);
      size.disconnect();
      forget();
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
