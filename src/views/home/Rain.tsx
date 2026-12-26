"use client";

import { useEffect, useRef } from "react";
import { calm, useOn } from "@/gui/store";
import styles from "./Stage.module.css";

type Drop = { x: number; y: number; size: number; pace: number };

export function Rain({ thunder }: { thunder: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frozen = useOn("Freeze");
  const moving = useOn("Animations");

  useEffect(() => {
    const node = canvas.current;
    const context = node?.getContext("2d");
    if (!node || !context) return;
    const still = frozen || calm();
    let drops: Drop[] = [];
    let frame = 0;
    let last = 0;

    const draw = (now: number) => {
      const spent = last ? Math.min(now - last, 60) / 1000 : 0;
      last = now;
      context.clearRect(0, 0, node.width, node.height);
      context.fillStyle = "rgb(176 200 246)";
      for (const drop of drops) {
        drop.y += drop.pace * spent;
        if (drop.y > node.height) {
          drop.y = -drop.size * 40;
          drop.x = Math.random() * node.width;
        }
        context.globalAlpha = 0.2 + drop.size * 0.28;
        context.fillRect(drop.x, drop.y, 1 + drop.size, 22 + drop.size * 46);
      }
      frame = still ? 0 : requestAnimationFrame(draw);
    };
    const size = () => {
      node.width = node.clientWidth;
      node.height = node.clientHeight;
      drops = Array.from({ length: Math.round(node.width / 6) }, () => {
        const near = Math.random();
        return {
          x: Math.random() * node.width,
          y: Math.random() * node.height,
          size: near,
          pace: 760 + near * 820,
        };
      });
      if (still) draw(0);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });

    size();
    observer.observe(node);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", size);
    };
  }, [frozen, moving]);

  return (
    <>
      <canvas ref={canvas} className={styles.rain} />
      {thunder ? <span className={styles.flash} /> : null}
    </>
  );
}
