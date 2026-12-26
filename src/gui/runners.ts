import { asset } from "@/lib/asset";
import { circleTime } from "./options/paint";
import { between, given, onOptions, wasChanged } from "./options/values";
import { calm, isOn, setOn } from "./store";

type Stop = () => void;
type Point = { x: number; y: number };

const STARS = 9;
const CELL = 40;
const MOST = 3000;

function layer(): HTMLElement {
  return document.getElementById("effects")!;
}

function sprite(className: string, { x, y }: Point, life: number): HTMLElement {
  const node = document.createElement("i");
  node.className = className;
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  layer().append(node);
  window.setTimeout(() => node.remove(), life);
  return node;
}

function ring(point: Point) {
  sprite("fx-ring", point, circleTime() + 20);
}

function stars(point: Point) {
  for (let i = 0; i < STARS; i++) {
    const angle = (i / STARS) * Math.PI * 2 + Math.random() * 0.6;
    const reach = 34 + Math.random() * 46;
    const [x, y] = [Math.cos(angle) * reach, Math.sin(angle) * reach + 18];
    sprite("fx-star", point, 640).animate(
      [
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(.3)`,
          opacity: 0,
        },
      ],
      { duration: 620, easing: "cubic-bezier(.1,.7,.3,1)", fill: "forwards" }
    );
  }
}

const HITS: Record<string, (point: Point) => void> = {
  JumpCircle: ring,
  Criticals: stars,
};

function hit(point: Point) {
  if (calm()) return;
  for (const name in HITS) if (isOn(name)) HITS[name](point);
}

function clicks(): Stop {
  let timer = 0;
  let point: Point = { x: 0, y: 0 };
  const release = () => window.clearTimeout(timer);
  const shake = () => (given("AutoClicker", "Jitter", false) ? Math.random() * 18 - 9 : 0);
  const again = () => {
    timer = window.setTimeout(
      () => {
        hit({ x: point.x + shake(), y: point.y + shake() });
        again();
      },
      1000 / between(given("AutoClicker", "CPS", [5, 8]))
    );
  };
  const move = (event: PointerEvent) => {
    point = { x: event.clientX, y: event.clientY };
  };
  const press = (event: PointerEvent) => {
    move(event);
    hit(point);
    release();
    if (isOn("AutoClicker")) again();
  };
  window.addEventListener("pointerdown", press);
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  return () => {
    release();
    window.removeEventListener("pointerdown", press);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", release);
    window.removeEventListener("pointercancel", release);
  };
}

function breadcrumbs(): Stop {
  const canvas = document.createElement("canvas");
  canvas.className = "fx-canvas";
  layer().append(canvas);
  const context = canvas.getContext("2d")!;
  let points: (Point & { at: number })[] = [];
  let frame = 0;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  const ink = (): ((index: number, now: number) => string) => {
    if (given("Breadcrumbs", "Rainbow", false)) {
      return (index, now) => `hsl(${(index * 7 + now / 9) % 360} 92% 62%)`;
    }
    if (wasChanged("Breadcrumbs", "Color")) {
      const color = given("Breadcrumbs", "Color", "#8466ffff");
      return () => color;
    }
    const style = getComputedStyle(document.documentElement);
    const pair = [style.getPropertyValue("--c1"), style.getPropertyValue("--c2")];
    return (index) => pair[index % 24 < 12 ? 0 : 1];
  };
  const draw = (now: number) => {
    const passing = given("Breadcrumbs", "Temporary", true);
    const life = passing ? given("Breadcrumbs", "LifeTime", 1) * 1000 : Infinity;
    const fade = passing && given("Breadcrumbs", "Fade", true);
    const color = ink();
    points = points.filter(({ at }) => now - at < life).slice(-MOST);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.lineWidth = 2 + given("Breadcrumbs", "LineHeight", 0.25) * 8;
    context.lineCap = "round";
    for (let i = 1; i < points.length; i++) {
      context.globalAlpha = fade ? 1 - (now - points[i].at) / life : 1;
      context.strokeStyle = color(i, now);
      context.beginPath();
      context.moveTo(points[i - 1].x, points[i - 1].y);
      context.lineTo(points[i].x, points[i].y);
      context.stroke();
    }
    frame = passing && points.length ? requestAnimationFrame(draw) : 0;
  };
  const again = () => {
    frame ||= requestAnimationFrame(draw);
  };
  const move = (event: PointerEvent) => {
    points.push({ x: event.clientX, y: event.clientY, at: performance.now() });
    again();
  };

  const forget = onOptions(again);

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", move, { passive: true });
  return () => {
    forget();
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", move);
    canvas.remove();
  };
}

function tracers(): Stop {
  const canvas = document.createElement("canvas");
  canvas.className = "fx-canvas";
  layer().append(canvas);
  const context = canvas.getContext("2d")!;
  let frame = 0;
  const draw = () => {
    const [width, height] = [window.innerWidth, window.innerHeight];
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    context.clearRect(0, 0, width, height);
    const style = getComputedStyle(document.documentElement);
    context.strokeStyle = wasChanged("Tracers", "Color")
      ? given("Tracers", "Color", "#00a0ff96")
      : style.getPropertyValue("--c1");
    context.lineWidth = given("Tracers", "Thickness", 2) * 0.75;
    context.globalAlpha = 0.85;
    context.beginPath();
    for (const node of document.querySelectorAll("main a, main button, header a, header button")) {
      const box = node.getBoundingClientRect();
      if (!box.width || box.bottom < 0 || box.top > height || box.right < 0 || box.left > width) continue;
      context.moveTo(width / 2, height);
      context.lineTo(box.left + box.width / 2, box.top + box.height / 2);
    }
    context.stroke();
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    canvas.remove();
  };
}

function notebot(): Stop {
  const audio = new AudioContext();
  const scale = [0, 3, 5, 7, 10, 12, 15];
  let step = 0;
  let degree = 2;
  let timer = 0;
  const beep = (semitones: number, volume: number, length: number) => {
    const wave = audio.createOscillator();
    const gain = audio.createGain();
    wave.type = "triangle";
    wave.frequency.value = 220 * 2 ** (semitones / 12);
    gain.gain.setValueAtTime(volume * given("Notebot", "Volume", 1), audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + length);
    wave.connect(gain).connect(audio.destination);
    wave.start();
    wave.stop(audio.currentTime + length);
  };
  const play = () => {
    if (step % 8 === 0) beep([-12, -14, -9, -7][(step / 8) % 4], 0.12, 0.9);
    if (step % 4 !== 3 || Math.random() > 0.5) {
      degree = Math.min(6, Math.max(0, degree + Math.floor(Math.random() * 5) - 2));
      beep(scale[degree], 0.09, 0.35);
    }
    step++;
    timer = window.setTimeout(play, 190 / given("Notebot", "Speed", 1));
  };
  play();
  return () => {
    window.clearTimeout(timer);
    void audio.close();
  };
}

function scaffold(): Stop {
  let last = "";
  const move = (event: PointerEvent) => {
    const x = Math.floor(event.clientX / CELL) * CELL;
    const y = (Math.floor(event.clientY / CELL) + 1) * CELL;
    if (last === `${x}:${y}`) return;
    last = `${x}:${y}`;
    sprite("fx-block", { x, y }, 1500);
  };
  window.addEventListener("pointermove", move, { passive: true });
  return () => window.removeEventListener("pointermove", move);
}

function fakePlayer(): Stop {
  const node = document.createElement("i");
  node.className = "fx-player";
  node.style.backgroundImage = `url(${asset("/media/face.png")})`;
  node.textContent = "FDPUser";
  layer().append(node);
  const path: (Point & { at: number })[] = [
    { x: window.innerWidth * 0.7, y: window.innerHeight * 0.4, at: 0 },
  ];
  let frame = 0;
  const move = (event: PointerEvent) =>
    path.push({ x: event.clientX, y: event.clientY, at: performance.now() });
  const follow = (now: number) => {
    while (path.length > 1 && now - path[1].at > 650) path.shift();
    node.style.transform = `translate(${path[0].x}px, ${path[0].y}px)`;
    frame = requestAnimationFrame(follow);
  };
  window.addEventListener("pointermove", move, { passive: true });
  frame = requestAnimationFrame(follow);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", move);
    node.remove();
  };
}

function autoWalk(): Stop {
  let frame = 0;
  let last = performance.now();
  let position = window.scrollY;
  const waiting = () => document.querySelector("dialog[open]") !== null;
  const leave = () => {
    if (!waiting()) setOn("AutoWalk", false);
  };
  const click = (event: MouseEvent) => {
    if ((event.target as Element).closest("a[href]")) setOn("AutoWalk", false);
  };
  const key = (event: KeyboardEvent) => {
    if (/^(Arrow|Page|Home|End| |Escape)/.test(event.key)) leave();
  };
  const walk = (now: number) => {
    if (waiting()) {
      last = now;
      frame = requestAnimationFrame(walk);
      return;
    }
    if (Math.abs(window.scrollY - position) > 2) position = window.scrollY;
    position += Math.min(now - last, 60) * (isOn("Speed") ? 0.32 : 0.14);
    last = now;
    window.scrollTo({ top: position, behavior: "instant" });
    const end = document.documentElement.scrollHeight - window.innerHeight - 2;
    if (position >= end) leave();
    else frame = requestAnimationFrame(walk);
  };
  frame = requestAnimationFrame(walk);
  window.addEventListener("wheel", leave, { passive: true });
  window.addEventListener("touchmove", leave, { passive: true });
  window.addEventListener("keydown", key);
  document.addEventListener("click", click, true);
  return () => {
    cancelAnimationFrame(frame);
    document.removeEventListener("click", click, true);
    window.removeEventListener("wheel", leave);
    window.removeEventListener("touchmove", leave);
    window.removeEventListener("keydown", key);
  };
}

export const RUNNERS: Record<string, () => Stop> = {
  Breadcrumbs: breadcrumbs,
  Scaffold: scaffold,
  FakePlayer: fakePlayer,
  AutoWalk: autoWalk,
  Tracers: tracers,
  Notebot: notebot,
};

export const startClicks = clicks;
