"use client";

import type { CSSProperties, ReactNode } from "react";
import { given, useChanged } from "@/gui/options/values";
import styles from "./Hat.module.css";

const HAT = "ChineseHat";
const FACES = ["front", "back", "left", "right", "top", "bottom"];

function Halo() {
  const radius = given(HAT, "HaloRadius", 0.4) * 16;
  const tube = given(HAT, "HaloThickness", 0.06) * 16;
  return (
    <i
      className={styles.halo}
      style={{ "--far": radius + tube, "--thick": tube * 2 } as CSSProperties}
    />
  );
}

function Orbs() {
  const count = Math.round(given(HAT, "OrbsCount", 6));
  const speed = given(HAT, "OrbsSpinSpeed", 2);
  const style = {
    "--far": given(HAT, "OrbsRadius", 0.5) * 16,
    "--side": given(HAT, "OrbsSize", 0.1) * 32,
    "--turn": `${speed ? (Math.PI * 2) / Math.abs(speed) : 0}s`,
    "--way": speed < 0 ? "reverse" : "normal",
    "--back": speed < 0 ? "normal" : "reverse",
  } as CSSProperties;
  return (
    <span className={styles.orbs} style={style}>
      {Array.from({ length: count }, (_, index) => (
        <span key={index} style={{ "--angle": `${(index / count) * 360}deg` } as CSSProperties}>
          <span>
            {FACES.map((face) => (
              <i key={face} data-face={face} />
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

function useShape(): ReactNode {
  useChanged(HAT);
  const shape = given(HAT, "Shape", "Cone");
  if (shape === "Halo") return <Halo />;
  return shape === "Orbs" ? <Orbs /> : null;
}

export function LogoHat() {
  const shape = useShape();
  if (shape) return <span className={`${styles.logo} hat`}>{shape}</span>;
  const half = given(HAT, "ConeWidth", 0.5) * 40;
  const tall = given(HAT, "ConeHeight", 0.5) * 28;
  const top = `M20 ${14 - tall}l${half} ${tall}`;
  return (
    <svg className={`${styles.cone} hat`} viewBox="0 0 40 16">
      <path d={`${top}q${-half} 4-${half * 2} 0z`} fill="var(--hat, var(--c1))" />
      <path d={`${top}q${half * -0.45} 2-${half} 2z`} fill="#000" opacity=".22" />
    </svg>
  );
}

export function PlayerHat() {
  const shape = useShape();
  if (shape) return <span className={`${styles.player} hat`}>{shape}</span>;
  const wide = given(HAT, "ConeWidth", 0.5) * 17.4;
  const tall = given(HAT, "ConeHeight", 0.5) * 7.04;
  const style = {
    "--tall": tall,
    "--wide": 2 * wide * Math.tan(Math.PI / 8),
    "--long": Math.hypot(wide, tall),
    "--lean": `${(Math.atan2(wide, tall) * 180) / Math.PI}deg`,
  } as CSSProperties;
  return (
    <span className={`${styles.pieces} hat`} style={style}>
      {Array.from({ length: 8 }, (_, index) => (
        <i key={index} style={{ "--n": index } as CSSProperties} />
      ))}
    </span>
  );
}
