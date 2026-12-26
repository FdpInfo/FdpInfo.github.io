import { themeByName } from "@/lib/client-data";
import { DEFAULT_THEME, skyColor, type Rgb } from "@/lib/theme";
import { calm, isOn } from "./store";

type Source = HTMLVideoElement | HTMLImageElement;
type Pair = [Rgb, Rgb];

const WAVE = 1900;
const REACH = 1.72;

const VERTEX = `
attribute vec2 p;
varying vec2 v;
void main() {
  v = vec2(p.x * .5 + .5, .5 - p.y * .5);
  gl_Position = vec4(p, 0., 1.);
}`;

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;
uniform sampler2D media;
uniform vec3 oldFrom, oldTo, newFrom, newTo;
uniform float wave;
void main() {
  vec3 x = texture2D(media, v).rgb;
  float gate = smoothstep(0., .05, min(x.r, x.b) - x.g);
  float amount = clamp((x.b - x.g) / (max(x.b, .01) * .733), 0., 1.);
  float side = smoothstep(.2, .95, v.x * .75 + v.y * .25);
  float reach = distance((v - vec2(.62, .56)) * vec2(1., .46), vec2(0.)) * 1.6 + (.55 - x.b) * .5;
  float fresh = smoothstep(reach - .02, reach + .2, wave);
  vec3 tint = mix(mix(oldFrom, oldTo, side), mix(newFrom, newTo, side), fresh);
  float rim = fresh * (1. - fresh) * 1.3;
  vec3 sky = x.b * mix(vec3(1.), tint, amount);
  sky += (newTo * .7 + .3) * rim * x.b * amount;
  gl_FragColor = vec4(mix(x, sky, gate), 1.);
}`;

function program(gl: WebGLRenderingContext): WebGLProgram | null {
  const made = gl.createProgram();
  if (!made) return null;
  for (const [type, code] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(made, shader);
  }
  gl.bindAttribLocation(made, 0, "p");
  gl.linkProgram(made);
  return gl.getProgramParameter(made, gl.LINK_STATUS) ? made : null;
}

function colorsOf(name: string): Pair {
  const theme = themeByName(name)!;
  return [skyColor(theme.from), skyColor(theme.to)];
}

function colorsNow(): Pair {
  const style = getComputedStyle(document.documentElement);
  return ["--c2", "--c1"].map((key) => {
    const [r, g, b] = (style.getPropertyValue(key).match(/[\d.]+/g) ?? []).map(Number);
    const part = (value = 0) => Math.round(value).toString(16).padStart(2, "0");
    return skyColor(`#${part(r)}${part(g)}${part(b)}`);
  }) as Pair;
}

function seen(node: Element): boolean {
  const box = node.getBoundingClientRect();
  return box.bottom > 0 && box.top < window.innerHeight;
}

export type Painter = { wear: (name: string) => void; stop: () => void };

export function paintSky(canvas: HTMLCanvasElement, source: Source, theme: string): Painter | null {
  const root = document.documentElement;
  const first = "sky" in root.dataset ? theme : DEFAULT_THEME;
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    failIfMajorPerformanceCaveat: true,
    powerPreference: "low-power",
  });
  const made = gl && program(gl);
  if (!gl || !made) return null;

  const video = source instanceof HTMLVideoElement ? source : null;
  const still = video ? new Image() : (source as HTMLImageElement);
  let old = colorsOf(first);
  let fresh = old;
  let wave = REACH;
  let started = 0;
  let animated = Boolean(themeByName(first)?.animated);
  let uploaded = false;
  let alive = true;
  let frame = 0;
  let clip = 0;
  let timer = 0;

  gl.useProgram(made);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) {
    gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
  }
  for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) {
    gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
  }
  gl.viewport(0, 0, canvas.width, canvas.height);
  const place = Object.fromEntries(
    ["oldFrom", "oldTo", "newFrom", "newTo", "wave"].map((name) => [
      name,
      gl.getUniformLocation(made, name),
    ])
  );

  const upload = () => {
    const playing = video && video.readyState > 1 && (video.currentTime > 0 || !video.paused);
    const picture = playing ? video : still;
    if (picture === still && !(still.complete && still.naturalWidth)) return;
    if (picture === still && uploaded) return;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
    uploaded = true;
  };
  const draw = () => {
    if (!alive || !uploaded) return;
    if (animated) old = fresh = colorsNow();
    gl.uniform3fv(place.oldFrom, old[0]);
    gl.uniform3fv(place.oldTo, old[1]);
    gl.uniform3fv(place.newFrom, fresh[0]);
    gl.uniform3fv(place.newTo, fresh[1]);
    gl.uniform1f(place.wave, wave);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.dataset.painted = "";
    root.dataset.sky = "";
  };
  const spread = (now: number) => {
    const part = Math.min(1, (now - started) / WAVE);
    wave = (1 - (1 - part) ** 1.7) * REACH;
    draw();
    frame = part < 1 && alive ? requestAnimationFrame(spread) : 0;
  };
  const follow = () => {
    if (!video || !alive) return;
    upload();
    if (!frame) draw();
    clip = video.requestVideoFrameCallback
      ? video.requestVideoFrameCallback(follow)
      : requestAnimationFrame(follow);
  };
  const begin = () => {
    upload();
    draw();
  };
  const lost = (event: Event) => {
    event.preventDefault();
    alive = false;
    delete canvas.dataset.painted;
    delete root.dataset.sky;
  };
  const turn = () => {
    window.clearInterval(timer);
    if (animated) timer = window.setInterval(() => seen(canvas) && !isOn("Freeze") && draw(), 170);
  };

  const wear = (name: string) => {
    const next = colorsOf(name);
    const early = frame > 0 && wave < REACH * 0.45;
    cancelAnimationFrame(frame);
    frame = 0;
    if (!early) old = fresh;
    fresh = next;
    animated = Boolean(themeByName(name)?.animated);
    turn();
    if (animated || calm() || isOn("Freeze") || !seen(canvas)) {
      wave = REACH;
      return draw();
    }
    if (!early) started = performance.now();
    frame = requestAnimationFrame(spread);
  };

  canvas.addEventListener("webglcontextlost", lost);
  if (video) still.src = video.poster;
  still.decode().then(begin, () => {});
  follow();
  turn();
  if (theme !== first) wear(theme);

  return {
    wear,
    stop() {
      alive = false;
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
      if (video?.cancelVideoFrameCallback) video.cancelVideoFrameCallback(clip);
      else cancelAnimationFrame(clip);
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
