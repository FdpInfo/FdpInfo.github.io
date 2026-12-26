"use client";

import { memo, useId, useMemo, type CSSProperties, type HTMLAttributes, type ReactNode, type RefObject } from "react";
import { useT } from "@/lib/i18n/client";
import { cornerOf, moveTo, rectOf, type Guide, type Point, type Screen } from "./geometry";
import { Hint } from "./Hint";
import { useSeen } from "./hooks";
import { infoOf } from "./info";
import styles from "./Stage.module.css";
import type { Drawing } from "./types";
import type { Target } from "./useDesk";
import type { Held } from "./useGrab";

type PlacedProps = {
  id: string;
  label: string;
  x: number;
  y: number;
  scale: number;
  zoom: number;
  depth: number;
  drawing: Drawing;
  selected: boolean;
  editing: boolean;
  end: boolean;
  help: string;
};

const ROOF = 16;
const END = 0.8;

export function carried(target: Target, held: Held | null, screen: Screen): Target {
  if (held?.id !== target.id) return target;
  const { anchor, scale } = held;
  return { ...target, anchor, piece: moveTo({ ...target.piece, scale }, anchor, screen) };
}

const Placed = memo(function Placed({
  id,
  label,
  x,
  y,
  scale,
  zoom,
  depth,
  drawing: { box, node },
  selected,
  editing,
  end,
  help,
}: PlacedProps) {
  const [left, top, right, bottom] = box;
  return (
    <div
      className={styles.piece}
      style={
        { "--k": zoom * scale, zIndex: depth, transform: `translate(${x}px, ${y}px) scale(${scale})` } as CSSProperties
      }
      data-element={id}
    >
      <div className={styles.drawing} aria-hidden="true">
        {node}
      </div>
      {editing ? (
        <button
          type="button"
          className={styles.grab}
          style={{ left, top, width: right - left, height: bottom - top }}
          aria-label={label}
          aria-pressed={selected}
          aria-describedby={help}
          data-piece={id}
          data-low={y + top * scale < ROOF || undefined}
          data-end={end || undefined}
        >
          <span>{label}</span>
        </button>
      ) : null}
    </div>
  );
});

function Mark({ target: { piece, drawing, anchor } }: { target: Target }) {
  const { box } = drawing;
  const { left, top, right, bottom } = rectOf(anchor, box, piece.scale);
  const corner = cornerOf(box);
  return (
    <i className={styles.mark} style={{ left, top, width: right - left, height: bottom - top }}>
      {infoOf(piece.type).fixed ? null : (
        <i
          className={styles.size}
          data-size=""
          data-x={corner.x === box[0] ? "left" : "right"}
          data-y={corner.y === box[1] ? "top" : "bottom"}
        />
      )}
    </i>
  );
}

function Guides({ guides }: { guides: readonly Guide[] }) {
  return guides.map(({ axis, at, from, to }) => (
    <i
      key={`${axis}${at}`}
      className={styles.guide}
      data-axis={axis}
      style={axis === "x" ? { left: at, top: from, height: to - from } : { top: at, left: from, width: to - from }}
    />
  ));
}

export function Stage({
  stage,
  screen,
  targets,
  chosen,
  held,
  editing,
  hinting,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & {
  stage: RefObject<HTMLDivElement | null>;
  screen: Screen | null;
  targets: readonly Target[];
  chosen: Target | undefined;
  held: Held | null;
  editing: boolean;
  hinting: boolean;
  children: ReactNode;
}) {
  const { stage: text } = useT("hud");
  const help = useId();
  const open = useSeen(stage, 0.6);

  const depths = useMemo(() => {
    const order = [...targets].sort((a, b) => infoOf(b.piece.type).priority - infoOf(a.piece.type).priority);
    return new Map(order.map(({ id }, depth) => [id, depth]));
  }, [targets]);
  const placed = useMemo(() => [...targets].sort((a, b) => Number(a.id) - Number(b.id)), [targets]);

  const at = (target: Target): Point => (held?.id === target.id ? held.anchor : target.anchor);
  const first = hinting && open ? placed.find(({ piece }) => piece.type === "Watermark") : undefined;

  return (
    <div
      ref={stage}
      className={styles.stage}
      role="group"
      aria-label={text.label}
      tabIndex={-1}
      data-held={held ? "" : undefined}
      data-hold={held ? "" : undefined}
      {...rest}
    >
      <p id={help} hidden>
        {text.keys}
      </p>
      {screen ? (
        <div
          className={styles.screen}
          style={
            {
              width: screen.width,
              height: screen.height,
              scale: String(screen.zoom),
              "--zoom": screen.zoom,
            } as CSSProperties
          }
          translate="no"
        >
          {placed.map((target) => (
            <Placed
              key={target.id}
              id={target.id}
              label={infoOf(target.piece.type).label}
              x={at(target).x}
              y={at(target).y}
              scale={held?.id === target.id ? held.scale : target.piece.scale}
              zoom={screen.zoom}
              depth={depths.get(target.id)!}
              drawing={target.drawing}
              selected={target === chosen}
              editing={editing}
              end={at(target).x + target.drawing.box[0] * target.piece.scale > screen.width * END}
              help={help}
            />
          ))}
          {editing && chosen ? <Mark target={carried(chosen, held, screen)} /> : null}
          {held ? <Guides guides={held.guides} /> : null}
          {editing && first ? (
            <Hint
              id={first.id}
              rect={rectOf(first.anchor, first.drawing.box, first.piece.scale)}
              stage={stage}
            />
          ) : null}
          {children}
        </div>
      ) : null}
    </div>
  );
}
