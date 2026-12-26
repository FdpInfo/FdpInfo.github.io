"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@/components/icons";
import { calm, setTheme, switchAuto, themeChanges, useChanging, useGui } from "@/gui/store";
import { WHEEL, moveChoice } from "@/gui/ThemeStrip";
import { THEMES, themeByName } from "@/lib/client-data";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { contrast } from "@/lib/theme";
import styles from "./Themes.module.css";

const STEP = 360 / WHEEL.length;
const OUTER = 590;
const INNER = 214;

function point(radius: number, degrees: number): string {
  const angle = ((180 + degrees) * Math.PI) / 180;
  return `${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`;
}

const HALF = STEP / 2;
const WEDGE = [
  `M${point(OUTER, -HALF)}`,
  `A${OUTER} ${OUTER} 0 0 1 ${point(OUTER, HALF)}`,
  `L${point(INNER, HALF)}`,
  `A${INNER} ${INNER} 0 0 0 ${point(INNER, -HALF)}`,
  "Z",
].join("");

function inkOn(color: string): string {
  return contrast("#ffffff", color) >= 3 ? "#fff" : "#141216";
}

const WEDGES = WHEEL.map((theme, index) => ({
  ...theme,
  angle: index * STEP,
  ink: inkOn(theme.from),
}));

export function Themes() {
  const { themes } = useT("home");
  const { colors } = useT("common");
  const changing = useChanging();
  const current = useGui((state) => state.theme);
  const theme = themeByName(current)!;
  const wheel = useRef<SVGSVGElement>(null);
  const turn = useRef(0);
  const timer = useRef(0);
  const [spinning, setSpinning] = useState(false);
  const index = WEDGES.findIndex(({ name }) => name === current);

  const rotate = (degrees: number, seconds: number) => {
    turn.current = degrees;
    if (!wheel.current) return;
    wheel.current.style.transitionDuration = `${seconds}s`;
    wheel.current.style.rotate = `${degrees}deg`;
  };

  useEffect(() => {
    const target = -index * STEP;
    const away = (((target - turn.current) % 360) + 540) % 360 - 180;
    if (Math.abs(away) > 0.01) rotate(turn.current + away, 0.7);
  }, [index]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const spin = () => {
    if (spinning) return;
    const next = Math.floor(Math.random() * WEDGES.length);
    if (calm()) return setTheme(WEDGES[next].name, true);
    const away = (((-next * STEP - turn.current) % 360) - 360) % 360;
    const before = themeChanges();
    rotate(turn.current + away - 720, 3.2);
    setSpinning(true);
    timer.current = window.setTimeout(() => {
      if (themeChanges() === before) setTheme(WEDGES[next].name);
      setSpinning(false);
    }, 3200);
  };

  return (
    <section id="themes" className={styles.themes} data-spinning={spinning || undefined}>
      <div className="wrap">
        <div className={styles.text}>
          <h2 className="title">{fill(themes.title, { count: THEMES.length })}</h2>
          <p className="lead">{themes.lead}</p>
          <p className={styles.current}>
            <span>{themes.current}</span>
            <strong>{current}</strong>
          </p>
          <p className={styles.colors} translate="no">
            <i style={{ background: theme.from }} />
            <code>{theme.from}</code>
            <i style={{ background: theme.to }} />
            <code>{theme.to}</code>
          </p>
          <div className="actions">
            <button type="button" className="btn" aria-disabled={spinning} onClick={spin}>
              {themes.random}
            </button>
            <button type="button" className="btn btn--plain" onClick={switchAuto}>
              {changing ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
              {changing ? colors.stop : colors.start}
            </button>
          </div>
        </div>
      </div>
      <div className={styles.window}>
        <svg
          ref={wheel}
          className={styles.wheel}
          viewBox="-610 -610 1220 1220"
          role="radiogroup"
          aria-label={themes.label}
          data-hold=""
          onKeyDown={moveChoice}
        >
          <defs>
            {WEDGES.map(({ name, from, to }) => (
              <radialGradient key={name} id={`wheel-${name}`} cx="0" cy="0" r={OUTER} gradientUnits="userSpaceOnUse">
                <stop offset={INNER / OUTER} stopColor={to} />
                <stop offset="0.94" stopColor={from} />
              </radialGradient>
            ))}
          </defs>
          {WEDGES.map(({ name, angle, ink }) => (
            <g
              key={name}
              role="radio"
              aria-checked={name === current}
              aria-label={name}
              tabIndex={name === current ? 0 : -1}
              transform={`rotate(${angle})`}
              onClick={() => !spinning && setTheme(name, true)}
            >
              <path d={WEDGE} fill={`url(#wheel-${name})`} />
              <text x={-OUTER + 20} y="1" fill={ink} aria-hidden="true">
                {name}
              </text>
            </g>
          ))}
        </svg>
        <span className={styles.pointer} aria-hidden="true" />
      </div>
    </section>
  );
}
