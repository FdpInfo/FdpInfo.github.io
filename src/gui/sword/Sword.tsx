"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { asset } from "@/lib/asset";
import { themeByName } from "@/lib/client-data";
import { useT } from "@/lib/i18n/client";
import type { Read } from "../options/when";
import { calm, isOn, useGui } from "../store";
import { holdSword, type Hand } from "./hand";
import type { Held } from "./poses";
import styles from "./Sword.module.css";

const LONG = 220;

function heldNow(read: Read): Held {
  const number = (key: string) => Number(read(key));
  return {
    mode: String(read("Mode")),
    odd: read("OddSwing") === true,
    speed: number("SwingSpeed"),
    depth: number("ItemScale"),
    x: number("X"),
    y: number("Y"),
    z: number("Z"),
    scale: number("Scale"),
    turnX: number("PositionRotationX"),
    turnY: number("PositionRotationY"),
    turnZ: number("PositionRotationZ"),
    spins: read("ItemRotate") === true,
    spinMode: String(read("ItemRotateMode")),
    spinSpeed: number("RotateSpeed"),
  };
}

export function Sword({ read, wide }: { read: Read; wide: boolean }) {
  const { options: text } = useT("common");
  const theme = useGui((state) => state.theme);
  const holder = useRef<HTMLDivElement>(null);
  const hand = useRef<Hand | null>(null);
  const press = useRef({ timer: 0, blocks: false });
  const now = JSON.stringify(heldNow(read));
  const [worn, setWorn] = useState(now);
  const [first] = useState(now);
  const [blocks, setBlocks] = useState(true);
  const [works, setWorks] = useState(true);
  const [round, setRound] = useState(1);

  if (worn !== now) {
    const [old, fresh] = [JSON.parse(worn), JSON.parse(now)] as Held[];
    const only = (...keys: (keyof Held)[]) => keys.some((key) => old[key] !== fresh[key]);
    setWorn(now);
    if (only("odd")) setBlocks(false);
    else if (only("mode", "spins", "spinMode", "spinSpeed")) setBlocks(true);
  }

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const again = () => setRound(round + 1);
    canvas.addEventListener("webglcontextrestored", again);
    holder.current?.append(canvas);
    hand.current = holdSword(canvas, JSON.parse(first));
    if (!hand.current) setWorks(false);
    return () => {
      canvas.removeEventListener("webglcontextrestored", again);
      hand.current?.stop();
      hand.current = null;
      canvas.remove();
    };
  }, [first, round]);

  useEffect(() => hand.current?.wear(JSON.parse(worn)), [worn, round]);

  useEffect(() => hand.current?.block(blocks), [blocks, round]);

  useEffect(() => {
    hand.current?.draw();
    if (!themeByName(theme)?.animated) return;
    const timer = window.setInterval(() => {
      if (!calm() && !isOn("Freeze")) hand.current?.draw();
    }, 170);
    return () => window.clearInterval(timer);
  }, [theme, round]);

  const down = (event: PointerEvent<HTMLDivElement>) => {
    const now = press.current;
    if (event.pointerType === "mouse" && event.button === 0) return hand.current?.hit();
    if (event.pointerType === "mouse" && event.button !== 2) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const block = () => {
      now.blocks = true;
      setBlocks(true);
    };
    if (event.pointerType === "mouse") return block();
    window.clearTimeout(now.timer);
    now.timer = window.setTimeout(block, LONG);
  };

  const up = (event: PointerEvent<HTMLDivElement>) => {
    const now = press.current;
    window.clearTimeout(now.timer);
    if (now.blocks) setBlocks(false);
    else if (event.type === "pointerup" && event.pointerType !== "mouse") hand.current?.hit();
    now.blocks = false;
  };

  if (!works) return null;

  return (
    <div
      className={styles.sword}
      role="group"
      aria-label={text.sword}
      data-wide={wide || undefined}
    >
      <div
        ref={holder}
        className={styles.view}
        aria-hidden="true"
        style={{ backgroundImage: `url(${asset("/media/sky-day.webp")})` }}
        onPointerDown={down}
        onPointerUp={up}
        onPointerCancel={up}
        onContextMenu={(event) => event.preventDefault()}
      />
      <div className={styles.keys}>
        <button type="button" onClick={() => hand.current?.hit()}>
          {text.hit}
        </button>
        <button type="button" aria-pressed={blocks} onClick={() => setBlocks(!blocks)}>
          {text.block}
        </button>
        {wide ? <p>{text.math}</p> : null}
      </div>
    </div>
  );
}
