import { given } from "./values";

const LIMIT = 62;

type Shape = (grow: number, color: string) => string;

function cross(size: number, gap: number, half: number, dot: boolean): Shape {
  return (grow, color) => {
    const side = half + grow;
    const arms = [
      [gap, -side, size, side * 2],
      [-gap - size, -side, size, side * 2],
      [-side, gap, side * 2, size],
      [-side, -gap - size, side * 2, size],
      ...(dot ? [[-side, -side, side * 2, side * 2]] : []),
    ];
    const path = arms.map(([x, y, width, height]) => `M${x} ${y}h${width}v${height}h${-width}z`);
    return `<path fill="${color}" d="${path.join("")}"/>`;
  };
}

function disc(radius: number): Shape {
  return (grow, color) => `<circle r="${radius + grow}" fill="${color}"/>`;
}

function ring(radius: number, width: number): Shape {
  return (grow, color) =>
    `<circle r="${radius}" fill="none" stroke="${color}" stroke-width="${width + grow}"/>`;
}

function shape(style: string): [Shape, number, number] {
  const size = given("Crosshair", "Size", 5);
  const gap = given("Crosshair", "Gap", 3);
  const half = given("Crosshair", "Thickness", 1) / 2;
  if (style === "Dot") {
    const radius = given("Crosshair", "DotRadius", 2.5);
    return [disc(radius), radius + 1, 0.6];
  }
  if (style === "Circle") {
    const radius = given("Crosshair", "Radius", 6);
    if (given("Crosshair", "Filled", false)) return [disc(radius), radius + 1, 0.6];
    const width = given("Crosshair", "CircleWidth", 1.5) / 2;
    return [ring(radius, width), radius + width, 0.5];
  }
  const dot = style === "CSGO" || given("Crosshair", "CenterDot", false);
  return [cross(size, gap, half, dot), Math.max(gap + size, half) + 1, 0.5];
}

export function cursor(): string {
  const [draw, reach, edge] = shape(given("Crosshair", "Style", "Cross"));
  const vanilla = !given("Crosshair", "HideVanilla", true);
  const full = Math.max(reach, vanilla ? 5 : 0);
  const scale = Math.min(2, LIMIT / full);
  const side = Math.ceil(full * scale) + 1;
  const color = given("Crosshair", "Color", "#ffffffff");
  const parts = [
    vanilla ? '<path fill="#fffc" d="M-4.5-.5h9v1h-9zM-.5-4.5h1v9h-1z"/>' : "",
    given("Crosshair", "Outline", true) ? draw(edge, `#000000${color.slice(7)}`) : "",
    draw(0, color),
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${side * 2}" height="${side * 2}"><g transform="translate(${side} ${side}) scale(${scale.toFixed(3)})">${parts.join("")}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${side} ${side}, crosshair`;
}
