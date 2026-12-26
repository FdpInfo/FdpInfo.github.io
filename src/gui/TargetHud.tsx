"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import styles from "./Hud.module.css";
import { between, given } from "./options/values";
import { isOn, notify } from "./store";

const FULL = 20;

export function TargetHud() {
  const gui = useT("common").gui;
  const [health, setHealth] = useState(FULL);
  const [hits, setHits] = useState(0);

  useEffect(() => {
    let left = FULL;
    let timer = 0;
    const attack = () => {
      if (!isOn("Freeze")) {
        left -= isOn("Criticals") ? 3 : 2;
        setHits((count) => count + 1);
        if (left <= 0) {
          setHealth(0);
          notify("kill", "KillAura");
          left = FULL;
          timer = window.setTimeout(() => {
            setHealth(FULL);
            attack();
          }, 1400);
          return;
        }
        setHealth(left);
      }
      const pace = isOn("Speed") ? 1700 : 3400;
      timer = window.setTimeout(attack, pace / between(given("KillAura", "CPS", [5, 8])));
    };
    timer = window.setTimeout(attack, 500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={styles.target} aria-hidden="true">
      <span key={hits} className={styles.face} />
      <strong>{gui.target}</strong>
      <span className={styles.health}>{fill(gui.health, { count: health })}</span>
      <span className={styles.bar} style={{ scale: `${health / FULL} 1` }} />
    </div>
  );
}
