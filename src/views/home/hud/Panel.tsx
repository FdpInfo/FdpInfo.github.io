"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { rectOf, SCALE, type Screen } from "./geometry";
import { BackIcon } from "./icons";
import { HORIZONTAL, INFO, infoOf, VERTICAL } from "./info";
import styles from "./Panel.module.css";
import { Choice, OptionRows, Slider } from "./Rows";
import type { Horizontal, Piece, Vertical } from "./types";
import type { Target, Tools } from "./useDesk";
import { useFloating } from "./useFloating";

type Props = {
  screen: Screen;
  docked: boolean;
  creating: boolean;
  pieces: readonly Piece[];
  target: Target | undefined;
  holding: boolean;
  modules: readonly string[];
  tools: Tools;
};

const QUESTION = "Are you sure you want to reset?";

function Question({ onAnswer }: { onAnswer: (yes: boolean) => void }) {
  const no = useRef<HTMLButtonElement>(null);
  useEffect(() => no.current?.focus({ preventScroll: true }), []);
  return (
    <div className={styles.question} role="group" aria-label={QUESTION}>
      <p>{QUESTION}</p>
      <button type="button" data-answer="yes" onClick={() => onAnswer(true)}>
        Yes
      </button>
      <button ref={no} type="button" data-answer="no" onClick={() => onAnswer(false)}>
        No
      </button>
    </div>
  );
}

function List({ pieces, tools }: Pick<Props, "pieces" | "tools">) {
  const [asking, setAsking] = useState(false);
  const reset = useRef<HTMLButtonElement>(null);
  const answer = (yes: boolean) => {
    setAsking(false);
    reset.current?.focus({ preventScroll: true });
    if (yes) tools.wear("standard");
  };
  return (
    <>
      <button type="button" className={styles.strong} data-first="" onClick={tools.open}>
        Create element
      </button>
      <button
        ref={reset}
        type="button"
        className={styles.strong}
        aria-expanded={asking}
        onClick={() => setAsking(!asking)}
      >
        Reset
      </button>
      {asking ? <Question onAnswer={answer} /> : null}
      <p className={styles.heading}>Available Elements</p>
      {[...pieces]
        .sort((a, b) => Number(a.id) - Number(b.id))
        .map(({ id, type }) => (
          <button key={id} type="button" onClick={() => tools.pick(id)}>
            {infoOf(type).label}
          </button>
        ))}
    </>
  );
}

function Create({ pieces, tools }: Pick<Props, "pieces" | "tools">) {
  return INFO.filter(({ type, single }) => !single || !pieces.some((piece) => piece.type === type)).map(
    ({ type, name }) => (
      <button key={type} type="button" onClick={() => tools.add(type)}>
        {name}
      </button>
    )
  );
}

function Details({ target, modules, tools }: Pick<Props, "modules" | "tools"> & { target: Target }) {
  const { panel } = useT("hud");
  const { piece, anchor } = target;
  const { type, x, y, scale, horizontal, vertical, options } = piece;
  return (
    <>
      <p className={styles.spot}>
        X: {(anchor.x / scale).toFixed(2)} ({x.toFixed(2)})
      </p>
      <p className={styles.spot}>
        Y: {(anchor.y / scale).toFixed(2)} ({y.toFixed(2)})
      </p>
      {infoOf(type).fixed ? (
        <p>Scale: {scale.toFixed(2)}</p>
      ) : (
        <Slider name="Scale" text={scale.toFixed(2)} value={scale} {...SCALE} onChange={tools.resize} />
      )}
      <Choice<Horizontal>
        name="H:"
        hint={panel.horizontal}
        choices={HORIZONTAL}
        value={horizontal}
        inline
        onPick={(side) => tools.turn({ horizontal: side })}
      />
      <Choice<Vertical>
        name="V:"
        hint={panel.vertical}
        choices={VERTICAL}
        value={vertical}
        inline
        onPick={(side) => tools.turn({ vertical: side })}
      />
      <OptionRows type={type} options={options} modules={modules} onChange={tools.change} />
    </>
  );
}

export function Panel({ screen, docked, creating, pieces, target, holding, modules, tools }: Props) {
  const { panel: text } = useT("hud");
  const { panel, avoid, style, nudge, grip } = useFloating(screen);
  const holder = useRef<HTMLDivElement>(null);
  const inside = useRef(false);
  const view = creating ? "create" : (target?.id ?? "list");
  const title = creating ? "Create element" : target ? infoOf(target.piece.type).label : "Element Editor";

  useEffect(() => {
    if (!inside.current) return;
    panel.current?.querySelector<HTMLElement>("[data-first]")?.focus({ preventScroll: true });
  }, [panel, view]);

  useLayoutEffect(() => {
    if (docked || !target || holding) return;
    avoid(rectOf(target.anchor, target.drawing.box, target.piece.scale));
  }, [docked, view, holding]);

  useLayoutEffect(() => {
    const node = holder.current!;
    const roof = parseFloat(getComputedStyle(node).scrollMarginTop);
    if (docked && node.getBoundingClientRect().top < roof) node.scrollIntoView({ block: "start", behavior: "instant" });
  }, [docked, view]);

  return (
    <div ref={holder} className={docked ? styles.sheet : styles.float} style={docked ? undefined : style}>
      <div
        ref={panel}
        className={styles.panel}
        role="group"
        aria-label={title}
        lang="en"
        translate="no"
        data-panel=""
        data-hold=""
        data-view={creating ? "create" : target ? "details" : "list"}
        onFocus={() => {
          inside.current = true;
        }}
        onBlur={(event) => {
          inside.current = event.currentTarget.contains(event.relatedTarget);
        }}
      >
        <div className={styles.head} {...(docked ? null : grip)}>
          {view === "list" ? null : (
            <button
              type="button"
              aria-label={text.back}
              data-tip={text.back}
              data-first=""
              data-tool=""
              onClick={tools.back}
            >
              <BackIcon />
            </button>
          )}
          {docked ? (
            <strong>{title}</strong>
          ) : (
            <button type="button" aria-label={fill(text.move, { name: title })} onKeyDown={nudge}>
              {title}
            </button>
          )}
          {target && !creating ? (
            <button type="button" className={styles.remove} data-tool="" onClick={() => tools.remove(target.id)}>
              Delete
            </button>
          ) : null}
        </div>
        <div key={view} className={styles.body}>
          {creating ? (
            <Create pieces={pieces} tools={tools} />
          ) : target ? (
            <Details target={target} modules={modules} tools={tools} />
          ) : (
            <List pieces={pieces} tools={tools} />
          )}
        </div>
      </div>
    </div>
  );
}
