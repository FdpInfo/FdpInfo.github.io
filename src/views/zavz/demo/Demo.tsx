"use client";

import localFont from "next/font/local";
import Link from "next/link";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { closeDialog, openDialog, useGui, useOn } from "@/gui/store";
import { asset } from "@/lib/asset";
import { useHref, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { PRODUCTS } from "@/lib/products";
import { PROGRESS, PROGRESS_END, PROJECTS, type Project } from "./app";
import styles from "./Demo.module.css";
import { clicksDone, reduce, start } from "./flow";
import { Window } from "./Window";

const font = localFont({ src: "./space-grotesk.woff2", weight: "300 700", display: "swap", preload: false });

const TABS: readonly Project[] = ["fdp", "julia"];
const CLICKS = 7;
const CHECK_MS = 700;
const SCAN_MS = 1300;

export function Demo() {
  const { install, demo } = useT("zavz");
  const href = useHref();
  const pace = useOn("Speed") ? 0.45 : 1;
  const menuOpen = useGui((state) => state.dialog === "gui");
  const [flow, act] = useReducer(reduce, "fdp" as Project, start);
  const [near, setNear] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const { guide, step, jars, tick, saved } = flow;
  const checking = TABS.find((key) => jars[key] === "checking");
  const app = PROJECTS[saved ?? guide];

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      threshold: 0.6,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!checking) return;
    const timer = window.setTimeout(() => act({ type: "checked", project: checking }), CHECK_MS * pace);
    return () => window.clearTimeout(timer);
  }, [checking, pace]);

  useEffect(() => {
    if (step !== "scan") return;
    const timer = window.setTimeout(() => act({ type: "found" }), SCAN_MS * pace);
    return () => window.clearTimeout(timer);
  }, [step, pace]);

  useEffect(() => {
    if (step !== "run") return;
    const wait = (PROGRESS[tick + 1]?.at ?? PROGRESS_END) - PROGRESS[tick].at;
    const timer = window.setTimeout(() => act({ type: "tick" }), wait * pace);
    return () => window.clearTimeout(timer);
  }, [step, tick, pace]);

  useEffect(() => {
    if (!moved.current) return;
    const node = frame.current;
    const target = node?.querySelector<HTMLElement>('[role="dialog"]') ?? node;
    target?.focus({ preventScroll: true });
  }, [step]);

  const press = useCallback(() => {
    if (guide === "julia") act({ type: "menu" });
    else if (menuOpen) closeDialog("gui");
    else openDialog("gui");
  }, [guide, menuOpen]);

  useEffect(() => {
    if (step !== "game") return;
    const listen = (event: KeyboardEvent) => {
      if (event.code !== "ControlRight" || event.repeat) return;
      event.preventDefault();
      press();
    };
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, [step, press]);

  const steps = { fdp: install.fdpSteps, julia: install.juliaSteps }[guide];
  const clicks = clicksDone(flow);
  const now = clicks < 4 ? 2 : clicks < 7 ? 3 : 4;
  const caption = {
    home: saved ? fill(demo.launch, { button: app.launch }) : flow.nudged ? demo.first : demo.jar,
    projects:
      jars[flow.picked] === "ready"
        ? demo.save
        : jars[flow.picked] === "forge"
          ? demo.forge
          : fill(demo.folder, { name: PROJECTS[guide].label }),
    files: fill(demo.file, { file: PROJECTS[guide].file }),
    mode: fill(demo.mode, { button: app.detect }),
    scan: demo.scan,
    list: demo.list,
    run: { fdp: demo.waitFdp, julia: demo.waitJulia }[saved ?? guide],
    done: demo.done,
    game: steps[4],
  }[step];

  const restart = (project: Project) => {
    moved.current = false;
    act({ type: "restart", guide: project });
  };

  return (
    <section id="install" className="section">
      <div className="wrap">
        <h2 className="title">{install.title}</h2>
        <p className="lead">{demo.lead}</p>
        <div className={styles.columns}>
          <div className={styles.guide}>
            <div className={styles.tabs} role="group" aria-label={install.title}>
              {TABS.map((key) => (
                <button key={key} type="button" aria-pressed={guide === key} onClick={() => restart(key)}>
                  <img src={asset(PRODUCTS[key].icon)} width={34} height={34} alt="" />
                  {install[key]}
                </button>
              ))}
            </div>
            <ol className="steps">
              {steps.map((text, index) => (
                <li
                  key={text}
                  data-state={index < now ? "done" : index === now ? "now" : undefined}
                  aria-current={index === now ? "step" : undefined}
                >
                  {text}
                </li>
              ))}
            </ol>
            <p className={styles.links}>
              {guide === "fdp" ? (
                <Link href={`${href("/download/")}#inject`}>{install.getFdp}</Link>
              ) : (
                <Link href={`${href("/julia/")}#download`}>{install.getJulia}</Link>
              )}
            </p>
          </div>
          <div className={styles.stage}>
            <div className={styles.top}>
              <p role="status">{caption}</p>
              <span
                className={styles.count}
                role="img"
                aria-label={fill(demo.progress, { step: Math.min(clicks + 1, CLICKS), total: CLICKS })}
              >
                {Array.from({ length: CLICKS }, (_, index) => (
                  <i key={index} data-done={index < clicks ? "" : undefined} />
                ))}
              </span>
              <button type="button" disabled={!clicks && step === "home"} onClick={() => restart(guide)}>
                {demo.restart}
              </button>
            </div>
            <div
              ref={frame}
              className={`${styles.frame} ${font.className}`}
              role="group"
              aria-label={demo.label}
              tabIndex={-1}
              data-step={step}
              data-near={near || undefined}
              translate="no"
              onClickCapture={() => {
                moved.current = true;
              }}
              onKeyDown={(event) => {
                if (event.key !== "Escape" || step === "run" || step === "done" || step === "game") return;
                moved.current = true;
                act({ type: "close" });
              }}
            >
              {step === "game" ? (
                <div className={styles.game}>
                  <img
                    src={asset(guide === "fdp" ? "/media/sky.webp" : "/media/julia/demo.webp")}
                    width={1600}
                    height={900}
                    alt=""
                  />
                  {flow.menu ? (
                    <img
                      className={styles.menu}
                      src={asset("/media/zavz/julia-menu.webp")}
                      width={1040}
                      height={585}
                      alt={demo.menu}
                    />
                  ) : null}
                  <button type="button" className={styles.key} data-next={flow.menu ? undefined : ""} onClick={press}>
                    {demo.key}
                  </button>
                </div>
              ) : (
                <Window flow={flow} act={act} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
