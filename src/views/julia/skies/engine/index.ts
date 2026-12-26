import { onSight } from "@/lib/sight";
import { SKIES, viewOf, type Pair, type Sky as Info } from "../catalog";
import { openGround, type Ground } from "./ground";
import { createHead } from "./head";
import { blend, hasGround, lightOf } from "./light";
import { RAD, clamp, colorOf } from "./math";
import { createPace } from "./pace";
import { link } from "./program";
import { createStars } from "./stars";

export type Pack = {
  vertex: string;
  start: string;
  end: string;
  skies: Record<string, { time: number; view: Info["view"]; code: string }>;
};

type Setup = {
  view: Element;
  start: Info["view"];
  pixels: number;
  shown: (id: string) => void;
  drawn: (view: Readonly<Info["view"]>) => void;
  rested: (yaw: number) => void;
  failed: (id: string) => void;
  lost: () => void;
};

type Setter = "uniform1fv" | "uniform2fv" | "uniform3fv" | "uniform4fv";
type Box = { x: number; y: number; width: number; height: number };
type Sky = {
  info: Info;
  program: WebGLProgram | null;
  places: Record<string, { at: WebGLUniformLocation; set: Setter }> | null;
  broken: boolean;
  drawn: boolean;
  fresh: boolean;
  time: number;
  rate: number;
  uniforms: Record<string, number[]>;
  values: Record<string, number>;
};
type Pane = { sky: Sky; node: HTMLElement; box: Box };

const FADE = 0.6;
const LONGEST = 0.1;
const AHEAD = 3;
const LADDER = [1, 1, 0.75, 0.5625, 0.42];
const DOT: Box = { x: 0, y: 0, width: 1, height: 1 };

const PLAIN: Record<string, number[]> = {
  uScale: [1],
  uClouds: [1],
  uSunOwn: [1],
  uStars: [0.5],
  uTwinkle: [0.5],
  uStarCol: [1, 1, 1],
  uFlashDir: [0, 1, 0],
  uBright: [1],
  uSat: [1],
  uSpin: [1, 0],
  uContrast: [1],
  uOptA: [0, 0, 0, 0],
  uOptB: [0, 0, 0, 0],
};

function noisePixels(): Uint8Array {
  const side = 256;
  const red = new Uint8Array(side * side);
  const blue = new Uint8Array(side * side);
  let seed = -1640531527;
  const next = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return seed & 255;
  };
  for (let i = 0; i < red.length; i++) {
    red[i] = next();
    blue[i] = next();
  }
  const pixels = new Uint8Array(side * side * 4);
  for (let i = 0; i < red.length; i++) {
    const j = (((i >> 8) + 17) & 255) * side + ((i + 37) & 255);
    pixels[i * 4] = red[i];
    pixels[i * 4 + 1] = red[j];
    pixels[i * 4 + 2] = blue[i];
    pixels[i * 4 + 3] = blue[j];
  }
  return pixels;
}

function cameraOf(yaw: number, pitch: number): Float32Array {
  const [sy, cy] = [Math.sin(yaw * RAD), Math.cos(yaw * RAD)];
  const [sp, cp] = [Math.sin(pitch * RAD), Math.cos(pitch * RAD)];
  return new Float32Array([cy, 0, sy, -sy * sp, cp, cy * sp, -sy * cp, -sp, cy * cp]);
}

export function openSky(canvas: HTMLCanvasElement, pack: Pack, setup: Setup) {
  const { view, pixels } = setup;
  const gl = canvas.getContext("webgl", {
    failIfMajorPerformanceCaveat: true,
    powerPreference: "low-power",
  });
  if (!gl || !gl.getExtension("OES_standard_derivatives")) return null;
  if (!gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision) return null;
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  const setters: Record<number, Setter> = {
    [gl.FLOAT]: "uniform1fv",
    [gl.FLOAT_VEC2]: "uniform2fv",
    [gl.FLOAT_VEC3]: "uniform3fv",
    [gl.FLOAT_VEC4]: "uniform4fv",
  };

  const skies = new Map<string, Sky>();
  const stars = createStars();
  const head = createHead(setup.start);
  const pace = createPace(LADDER.length - 1, (level) => {
    if (level) panes = [];
    else if (!panes.length) showCards();
    measure();
  });
  let ground: Ground | null = null;
  let built = false;
  let main = DOT;
  let cards: { id: string; node: HTMLElement }[] = [];
  let panes: Pane[] = [];
  let shown: Sky | null = null;
  let leaving: Sky | null = null;
  let wanted: Sky | null = null;
  let paint: Pair | null = null;
  let fade = 1;
  let aim = [0, 0];
  let look = [0, 0];
  let cut = true;
  let turning = false;
  let last = 0;
  let frame = 0;
  let waiting: Sky[] = [];
  let busy = false;
  let moving = true;
  let roaming = true;
  let seen = true;
  let alive = true;

  const triangle = gl.createBuffer();
  const useTriangle = () => {
    gl.bindBuffer(gl.ARRAY_BUFFER, triangle);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  };
  useTriangle();
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) {
    gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
  }
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, noisePixels());
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);

  const dye = (sky: Sky) => {
    const [a, b] = paint ?? sky.info.colors;
    Object.assign(sky.uniforms, { uColA: colorOf(a), uColB: colorOf(b), uCustom: [paint ? 1 : 0] });
    sky.fresh = true;
  };

  const skyOf = (id: string): Sky => {
    const known = skies.get(id);
    if (known) return known;
    const info = SKIES.find((one) => one.id === id)!;
    const sky: Sky = {
      info,
      program: null,
      places: null,
      broken: false,
      drawn: false,
      fresh: true,
      time: pack.skies[id].time,
      rate: 1,
      uniforms: structuredClone(PLAIN),
      values: {},
    };
    dye(sky);
    skies.set(id, sky);
    for (const { id: option, value } of info.options) set(id, option, value);
    return sky;
  };

  function set(id: string, option: string, value: number) {
    const sky = skyOf(id);
    const { at } = sky.info.options.find((one) => one.id === option)!;
    sky.values[option] = value;
    if (at === "speed") sky.rate = value;
    else {
      const [name, part = "x"] = at.split(".");
      sky.uniforms[name]["xyzw".indexOf(part)] = value;
      sky.fresh = true;
    }
    wake();
  }

  const ready = (sky: Sky): boolean => {
    if (sky.places) return true;
    if (sky.broken || busy) return false;
    if (!sky.program) {
      busy = true;
      const { code } = pack.skies[sky.info.id];
      sky.program = link(gl, pack.vertex, `${pack.start}\n${code}\n${pack.end}`, ["p"]);
      return false;
    }
    if (parallel && !gl.getProgramParameter(sky.program, parallel.COMPLETION_STATUS_KHR)) return false;
    busy = true;
    if (!gl.getProgramParameter(sky.program, gl.LINK_STATUS)) {
      sky.broken = true;
      if (!gl.isContextLost()) setup.failed(sky.info.id);
      return false;
    }
    sky.places = {};
    const total = gl.getProgramParameter(sky.program, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < total; i++) {
      const info = gl.getActiveUniform(sky.program, i);
      const at = info && gl.getUniformLocation(sky.program, info.name);
      if (info && at) sky.places[info.name.replace("[0]", "")] = { at, set: setters[info.type] };
    }
    return true;
  };

  const lensOf = (fov: number, { width, height }: Box): [number, number] => {
    const lens = Math.tan((fov * RAD) / 2) * clamp(height / width, 1, 1.45);
    return [(lens * width) / height, lens];
  };

  const draw = (sky: Sky, box: Box, alpha: number, { yaw, pitch, fov }: Info["view"]) => {
    const places = sky.places!;
    const put = (name: string, value: ArrayLike<number>) => {
      const place = places[name];
      if (place) gl[place.set](place.at, value as Float32List);
    };
    gl.useProgram(sky.program);
    if (sky.fresh) for (const name in sky.uniforms) put(name, sky.uniforms[name]);
    sky.fresh = false;
    sky.drawn = true;
    const camera = cameraOf(yaw, pitch);
    const lens = lensOf(fov, box);
    const [x, y] = [look[0] * lens[0], look[1] * lens[1]];
    const gaze = [0, 1, 2].map((i) => camera[i] * x + camera[i + 3] * y - camera[i + 6]);
    const long = Math.hypot(...gaze);
    const quality = LADDER[pace.level];
    gl.uniformMatrix3fv(places.uCam.at, false, camera);
    put("uLens", lens);
    put("uDetail", [quality > 0.9 ? 5 : quality > 0.7 ? 4 : 3]);
    put("uTime", [sky.time]);
    put("uAlpha", [alpha]);
    put("uLook", gaze.map((value) => value / long));
    put("uMeteorA", stars.heads);
    put("uMeteorB", stars.tails);
    gl.viewport(box.x, box.y, box.width, box.height);
    gl.scissor(box.x, box.y, box.width, box.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const drawGround = () => {
    if (!ground || !shown) return;
    const lights = [leaving, shown].map((sky) => {
      if (!sky || !hasGround(sky.info.id)) return null;
      return lightOf(sky.info.id, paint ?? sky.info.colors, sky.values);
    });
    const [old, fresh] = lights;
    if (!old && !fresh) return;
    const { yaw, pitch, fov } = head.view;
    ground.draw({
      camera: cameraOf(yaw, pitch),
      lens: lensOf(fov, main),
      yaw,
      pitch,
      light: old && fresh ? blend(old, fresh, fade) : (fresh ?? old)!,
      alpha: old && fresh ? 1 : fresh ? (leaving ? fade : 1) : 1 - fade,
    });
    useTriangle();
  };

  const cardView = ({ info, values }: Sky): Info["view"] => {
    const { view: card } = pack.skies[info.id];
    const { yaw, pitch } = viewOf(info, values);
    return yaw === info.view.yaw && pitch === info.view.pitch ? card : { yaw, pitch, fov: card.fov };
  };

  const measure = () => {
    const outer = canvas.getBoundingClientRect();
    if (!outer.width || !outer.height) return;
    const nodes = [view, ...panes.map(({ node }) => node)];
    const boxes = nodes.map((node) => node.getBoundingClientRect());
    const area = boxes.reduce((total, box) => total + box.width * box.height, 1);
    const ratio = Math.min(window.devicePixelRatio || 1, Math.sqrt(pixels / area)) * LADDER[pace.level];
    const width = Math.max(1, Math.round(outer.width * ratio));
    const height = Math.max(1, Math.round(outer.height * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const [first, ...others] = boxes.map((box): Box => {
      const wide = Math.max(1, Math.round(box.width * ratio));
      const high = Math.max(1, Math.round(box.height * ratio));
      return {
        x: Math.round((box.left - outer.left) * ratio),
        y: height - Math.round((box.top - outer.top) * ratio) - high,
        width: wide,
        height: high,
      };
    });
    main = first;
    others.forEach((box, i) => (panes[i].box = box));
  };

  const paintAll = () => {
    gl.disable(gl.SCISSOR_TEST);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST);
    if (leaving) draw(leaving, main, 1, head.view);
    if (shown) {
      if (leaving) gl.enable(gl.BLEND);
      draw(shown, main, leaving ? fade : 1, head.view);
      gl.disable(gl.BLEND);
      drawGround();
    }
    for (const { sky, box } of panes) {
      if (sky.places) draw(sky, box, 1, cardView(sky));
    }
  };

  const advance = (dt: number) => {
    if (wanted?.broken) wanted = null;
    if (wanted && ready(wanted) && (built || !hasGround(wanted.info.id))) {
      pace.rest();
      if (!wanted.drawn) draw(wanted, DOT, 1, head.view);
      else {
        const back = wanted === leaving;
        leaving = cut ? null : !back && fade < 0.5 ? leaving : shown;
        shown = wanted;
        wanted = null;
        fade = !leaving ? 1 : back ? 1 - fade : 0;
        head.aim(viewOf(shown.info, shown.values), cut);
        setup.shown(shown.info.id);
      }
    }
    if (leaving) {
      fade += dt / FADE;
      if (fade >= 1) leaving = null;
    }
    look = look.map((value, i) => value + (aim[i] - value) * Math.min(1, dt * 9));
    if (moving) {
      for (const sky of new Set([shown, leaving, ...panes.map((pane) => pane.sky)])) {
        if (sky) sky.time += dt * sky.rate;
      }
      stars.chance(dt);
    }
    if (stars.flying) stars.step(dt);
  };

  const showCards = () => {
    panes = cards.map(({ id, node }) => ({ sky: skyOf(id), node, box: DOT }));
    for (const { sky } of panes) if (!sky.places && !waiting.includes(sky)) waiting.push(sky);
  };

  const tick = (now: number) => {
    frame = 0;
    if (!alive || !seen || gl.isContextLost()) return;
    const dt = last ? Math.min(LONGEST, (now - last) / 1000) : 0;
    last = now;
    busy = false;
    if (moving && dt) pace.watch(dt);
    const turned = turning;
    turning = head.step(dt, moving && roaming);
    if (turned && !turning) setup.rested(head.view.yaw);
    advance(dt);
    waiting = waiting.filter((sky, i) => i >= AHEAD || !(ready(sky) || sky.broken));
    paintAll();
    setup.drawn(head.view);
    const following = look.some((value, i) => Math.abs(value - aim[i]) > 0.002);
    const busyStill = wanted || leaving || turning || following || waiting.length > 0;
    if (moving || busyStill || stars.flying) wake();
    else last = 0;
  };

  function wake() {
    if (alive && seen && !frame) frame = requestAnimationFrame(tick);
  }

  const lost = (event: Event) => {
    event.preventDefault();
    alive = false;
    cancelAnimationFrame(frame);
    setup.lost();
  };
  const refresh = () => {
    measure();
    wake();
  };
  const resized = new ResizeObserver(refresh);
  canvas.addEventListener("webglcontextlost", lost);
  resized.observe(canvas);
  resized.observe(view);
  const forget = onSight(canvas, ({ isIntersecting }) => {
    seen = isIntersecting;
    last = 0;
    pace.rest();
    wake();
  });
  measure();
  openGround(gl, () => alive)
    .catch(() => null)
    .then((made) => {
      ground = made;
      built = true;
      wake();
    });

  return {
    set,
    has: (id: string) => Boolean(skies.get(id)?.places),
    get seen() {
      return seen;
    },
    show(id: string, still: boolean) {
      const sky = skyOf(id);
      cut = still || !sky.places;
      if (sky === shown) head.aim(viewOf(sky.info, sky.values), still);
      wanted = sky === shown ? null : sky;
      wake();
    },
    follow(id: string, still: boolean) {
      const sky = skies.get(id);
      if (!sky || sky !== shown) return;
      head.follow(viewOf(sky.info, sky.values), still);
      wake();
    },
    grab: head.grab,
    drag(x: number, y: number, dt: number) {
      const tall = view.clientHeight || 1;
      head.drag(x / tall, y / tall, dt);
      wake();
    },
    drop(slide: boolean) {
      head.drop(slide);
      wake();
      return head.view.yaw;
    },
    nudge(yaw: number, pitch: number, still: boolean) {
      wake();
      return head.nudge(yaw, pitch, still);
    },
    live(list: typeof cards) {
      for (const { node } of cards) resized.unobserve(node);
      cards = list;
      for (const { node } of cards) resized.observe(node);
      panes = [];
      pace.start(cards.length ? 0 : 1);
      wake();
    },
    gaze(x: number, y: number) {
      aim = [x, y];
      wake();
    },
    paint(colors: Pair | null) {
      if (String(colors) === String(paint)) return;
      paint = colors;
      skies.forEach(dye);
      wake();
    },
    star() {
      const { yaw, pitch } = head.view;
      stars.add(yaw + (Math.random() - 0.5) * 50, Math.max(12, pitch) + 14 + Math.random() * 14);
      wake();
    },
    play(on: boolean, turning: boolean) {
      moving = on;
      roaming = turning;
      last = 0;
      wake();
    },
    stop() {
      alive = false;
      cancelAnimationFrame(frame);
      resized.disconnect();
      forget();
      canvas.removeEventListener("webglcontextlost", lost);
      for (const { program } of skies.values()) gl.deleteProgram(program);
      setTimeout(() => {
        if (!canvas.isConnected) gl.getExtension("WEBGL_lose_context")?.loseContext();
      });
    },
  };
}

export type Engine = NonNullable<ReturnType<typeof openSky>>;
