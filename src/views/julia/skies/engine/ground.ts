import { paintAtlas } from "./atlas";
import type { Light } from "./light";
import { RAD, around, clamp } from "./math";
import { SECTORS, UNIT, buildMesh, type Mesh } from "./mesh";
import { link } from "./program";
import { RADIUS, TILES } from "./world";

const NEAREST = 0.15;
const FARTHEST = RADIUS * 1.6;
const SLICE = 7;

const VERTEX = `
attribute vec4 place, look;
uniform mat3 uCam;
uniform vec2 uLens;
uniform vec3 uFaces[6];
uniform vec3 uGlow;
varying vec3 vSpot, vLit;
varying float vHaze;
void main() {
  float side = floor(place.w / 32.);
  vec3 at = place.xyz / ${UNIT}.;
  vec3 seen = at * uCam;
  float far = length(at.xz) / ${RADIUS}.;
  gl_Position = vec4(seen.xy / uLens, (seen.z * ${(FARTHEST + NEAREST).toFixed(2)} + ${(2 * FARTHEST * NEAREST).toFixed(3)}) / ${(NEAREST - FARTHEST).toFixed(2)}, -seen.z);
  vSpot = vec3(look.xy, place.w - side * 32.);
  vLit = uFaces[int(side)] * look.z + uGlow * look.w;
  vHaze = 1. - exp(-far * far * 3.2);
}`;

const FRAGMENT = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform sampler2D uTiles;
uniform vec3 uFog, uWater;
uniform float uAlpha, uLamp;
varying vec3 vSpot, vLit;
varying float vHaze;
void main() {
  vec2 wide = max(fwidth(vSpot.xy) * 16., 1e-4);
  vec2 texel = clamp(vSpot.xy, 0., 1.) * 16.;
  vec2 part = fract(texel);
  vec2 soft = floor(texel) + clamp(part / wide, 0., .5) + clamp((part - 1.) / wide + .5, 0., .5);
  float x = (floor(vSpot.z + .5) * 16. + clamp(soft.x, .5, 15.5)) / ${TILES.length * 16}.;
  vec4 color = mix(
    texture2D(uTiles, vec2(x, clamp(soft.y, .5, 15.5) / 32.)),
    texture2D(uTiles, vec2(x, .75)),
    smoothstep(.6, 1.6, max(wide.x, wide.y))
  );
  if (color.a < .4) discard;
  color.rgb /= min(color.a / .784, 1.);
  vec3 lit = color.rgb * mix(vLit, vec3(uLamp), step(.9, color.a));
  lit = mix(lit, uWater * (color.b * .5 + .65), step(abs(vSpot.z - ${TILES.indexOf("water")}.), .5) * .8);
  gl_FragColor = vec4(mix(lit, uFog, vHaze), uAlpha);
}`;

export type Shot = {
  camera: Float32Array;
  lens: [number, number];
  yaw: number;
  pitch: number;
  light: Light;
  alpha: number;
};

const pause = () => new Promise((done) => setTimeout(done));

async function buildSlowly(alive: () => boolean): Promise<Mesh | null> {
  const build = buildMesh();
  let start = performance.now();
  for (;;) {
    const step = build.next();
    if (step.done) return step.value;
    if (performance.now() - start < SLICE) continue;
    await pause();
    if (!alive()) return null;
    start = performance.now();
  }
}

export async function openGround(gl: WebGLRenderingContext, alive: () => boolean) {
  if (!gl.getExtension("OES_element_index_uint")) return null;
  const program = link(gl, VERTEX, FRAGMENT, ["place", "look"]);
  const mesh = await buildSlowly(alive);
  await pause();
  if (!mesh || !alive() || !gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  const spots = gl.createBuffer();
  const looks = gl.createBuffer();
  const order = gl.createBuffer();
  const texture = gl.createTexture();
  gl.bindBuffer(gl.ARRAY_BUFFER, spots);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.places, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, looks);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.looks, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, order);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.order, gl.STATIC_DRAW);
  await pause();
  if (!alive()) return null;

  const { width, height, pixels } = paintAtlas();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) {
    gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
  }
  for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) {
    gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
  }
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  gl.activeTexture(gl.TEXTURE0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const [camera, lens, sides, glow, tiles, fog, water, alpha, lamp] = [
    "uCam",
    "uLens",
    "uFaces",
    "uGlow",
    "uTiles",
    "uFog",
    "uWater",
    "uAlpha",
    "uLamp",
  ].map(at);

  const inView = (sector: number, { yaw, pitch, lens: [wide, high] }: Shot) => {
    const tilt = pitch * RAD;
    const depth = Math.cos(tilt) - Math.abs(Math.sin(tilt)) * high;
    if (depth <= 0.05) return true;
    const half = Math.atan(wide / depth) / RAD;
    const size = 360 / SECTORS;
    return Math.abs(around((sector + 0.5) * size - yaw)) < half + size * 1.5;
  };

  return {
    draw(shot: Shot) {
      const { light } = shot;
      gl.useProgram(program);
      gl.enable(gl.DEPTH_TEST);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, spots);
      gl.vertexAttribPointer(0, 4, gl.SHORT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, looks);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 0, 0);
      gl.uniformMatrix3fv(camera, false, shot.camera);
      gl.uniform2fv(lens, shot.lens);
      gl.uniform3fv(sides, light.faces.flat());
      gl.uniform3fv(glow, light.glow);
      gl.uniform3fv(fog, light.fog.map((value) => clamp(value, 0, 1)));
      gl.uniform3fv(water, light.water);
      gl.uniform1i(tiles, 1);
      gl.uniform1f(alpha, shot.alpha);
      gl.uniform1f(lamp, light.lamp);
      if (shot.alpha < 1) gl.enable(gl.BLEND);
      for (let i = 0, from = -1; i <= SECTORS + 1; i++) {
        const drawn = i === SECTORS || (i < SECTORS && inView(i, shot));
        if (drawn && from < 0) from = i;
        if (drawn || from < 0) continue;
        const start = mesh.starts[from];
        gl.drawElements(gl.TRIANGLES, (mesh.starts[i] - start) * 6, gl.UNSIGNED_INT, start * 24);
        from = -1;
      }
      gl.disable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);
      gl.disableVertexAttribArray(1);
    },
  };
}

export type Ground = NonNullable<Awaited<ReturnType<typeof openGround>>>;
