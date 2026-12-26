"use client";

import type { Dispatch, ReactNode } from "react";
import { asset } from "@/lib/asset";
import { useT } from "@/lib/i18n/client";
import {
  APP,
  FILES,
  FOLDER,
  FORGE_FILE,
  LIST,
  MODE,
  PICKER,
  PROGRESS,
  PROJECTS,
  RUN,
  type Project,
} from "./app";
import type { Action, Flow, Jar } from "./flow";
import { AppIcon, type IconName } from "./icons";
import styles from "./Window.module.css";

type Props = { flow: Flow; act: Dispatch<Action> };

const BADGES: Record<Jar, [IconName, string]> = {
  none: ["alert", PICKER.missing],
  checking: ["loader", PICKER.checking],
  ready: ["done", PICKER.ready],
  forge: ["alert", PICKER.wrong],
};

const next = (wanted: boolean) => (wanted ? "" : undefined);

function Dialog({
  overline,
  title,
  mark,
  size,
  onClose,
  onRefresh,
  children,
}: {
  overline: string;
  title: string;
  mark?: boolean;
  size?: "small";
  onClose: () => void;
  onRefresh?: () => void;
  children: ReactNode;
}) {
  return (
    <div className={styles.dialog} role="dialog" aria-label={title} tabIndex={-1} data-size={size}>
      <div className={styles.head}>
        {mark ? (
          <span className={styles.mark}>
            <AppIcon name="layers" />
          </span>
        ) : null}
        <p>
          <small>{overline}</small>
          {title}
        </p>
        {onRefresh ? (
          <button type="button" className={styles.square} aria-label="Refresh client list" onClick={onRefresh}>
            <AppIcon name="refresh" />
          </button>
        ) : null}
        <button type="button" className={styles.square} aria-label="Close" onClick={onClose}>
          <AppIcon name="close" />
        </button>
      </div>
      {children}
    </div>
  );
}

function Card({ project, flow, act }: Props & { project: Project }) {
  const { label, detail, missing, file, size } = PROJECTS[project];
  const jar = flow.jars[project];
  const picked = flow.picked === project;
  const [icon, badge] = BADGES[jar];
  const path = jar === "none" ? "" : FOLDER + (jar === "forge" ? FORGE_FILE : file);
  const bad = jar === "none" || jar === "forge";
  const note = {
    none: missing,
    checking: "",
    ready: `${size}, updated ${flow.when}`,
    forge: PICKER.forgeCard[project],
  }[jar];
  return (
    <div className={styles.card} data-picked={next(picked)}>
      <button
        type="button"
        role="radio"
        aria-checked={picked}
        className={styles.project}
        onClick={() => act({ type: "pick", project })}
      >
        <span className={styles.icon}>
          {project === "fdp" ? (
            <img src={asset("/media/fdp.svg")} width={36} height={36} alt="" />
          ) : (
            <AppIcon name="sparkles" />
          )}
        </span>
        <span className={styles.about}>
          <strong>{label}</strong>
          <small>{detail}</small>
        </span>
        <span className={styles.badge} data-bad={next(bad)}>
          <AppIcon name={icon} className={jar === "checking" ? styles.turning : undefined} />
          {badge}
        </span>
        <span className={styles.radio}>{picked ? <AppIcon name="tick" /> : null}</span>
      </button>
      <span className={styles.path}>
        <code data-empty={next(!path)}>{path || PICKER.placeholder}</code>
        <span>
          <AppIcon name="reveal" />
        </span>
        <button
          type="button"
          aria-label={`Choose the ${label} JAR`}
          data-tip="Choose file"
          data-next={next(flow.guide === project && jar !== "checking" && flow.jars[flow.picked] !== "ready")}
          onClick={() => act({ type: "browse", project })}
        >
          <AppIcon name="folder" />
        </button>
      </span>
      {note ? (
        <small className={styles.note} data-bad={next(bad)}>
          {note}
        </small>
      ) : null}
    </div>
  );
}

function Projects({ flow, act }: Props) {
  const ready = flow.jars[flow.picked] === "ready";
  const close = () => act({ type: "close" });
  return (
    <Dialog overline={PICKER.overline} title={PICKER.title} mark size="small" onClose={close}>
      <div className={styles.body} role="radiogroup" aria-label={PICKER.title}>
        <Card project="julia" flow={flow} act={act} />
        <Card project="fdp" flow={flow} act={act} />
        {flow.jars[flow.picked] === "forge" ? <p className={styles.error}>{PICKER.forgeDialog}</p> : null}
      </div>
      <div className={styles.foot}>
        <span>{PICKER.note}</span>
        <button type="button" className={styles.dark} onClick={close}>
          {PICKER.cancel}
        </button>
        <button
          type="button"
          className={styles.light}
          disabled={!ready}
          data-next={next(ready)}
          onClick={() => act({ type: "save" })}
        >
          {PICKER.save}
        </button>
      </div>
    </Dialog>
  );
}

function Files({ flow, act }: Props) {
  const { demo } = useT("zavz");
  const close = () => act({ type: "close" });
  return (
    <div className={styles.files} role="dialog" aria-label={demo.open} tabIndex={-1}>
      <p className={styles.filesHead}>
        {demo.open}
        <button type="button" aria-label={demo.cancel} onClick={close}>
          <AppIcon name="close" />
        </button>
      </p>
      <p className={styles.where}>
        <AppIcon name="folder" />
        {FOLDER.slice(0, -1).split("\\").slice(1).join(" › ")}
      </p>
      <p className={styles.columns} aria-hidden="true">
        <span>{demo.name}</span>
        <span>{demo.size}</span>
      </p>
      <ul role="list">
        {FILES.map(({ name, size, project }) => (
          <li key={name}>
            <button
              type="button"
              data-next={next(project === flow.guide)}
              onClick={() =>
                act({
                  type: "choose",
                  project,
                  when: new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }),
                })
              }
            >
              <AppIcon name="code" />
              <span>{name}</span>
              <span>{size}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.filesFoot}>
        <span>Java Archives (*.jar)</span>
        <button type="button" onClick={close}>
          {demo.cancel}
        </button>
      </p>
    </div>
  );
}

function Mode({ flow, act }: Props) {
  const close = () => act({ type: "close" });
  const detect = () => act({ type: "detect" });
  if (flow.saved === "fdp") {
    return (
      <Dialog overline={MODE.overline} title={PROJECTS.fdp.label} onClose={close}>
        <div className={styles.body}>
          <p className={styles.help}>{MODE.fdpHelp}</p>
          <button type="button" className={styles.light} data-next="" onClick={detect}>
            <AppIcon name="zap" />
            {PROJECTS.fdp.detect}
          </button>
          <p className={styles.help}>{MODE.fdpDll}</p>
          <span className={styles.quiet}>{MODE.fdpChoose}</span>
          <span className={styles.dark}>
            <AppIcon name="radar" />
            {MODE.fdpWatch}
          </span>
        </div>
      </Dialog>
    );
  }
  return (
    <Dialog overline={MODE.overline} title={MODE.juliaTitle} onClose={close}>
      <div className={`${styles.body} ${styles.options}`}>
        <span className={styles.option}>
          <AppIcon name="folder" />
          <strong>{MODE.juliaManual[0]}</strong>
          <small>{MODE.juliaManual[1]}</small>
        </span>
        <button type="button" className={styles.option} data-next="" onClick={detect}>
          <AppIcon name="radar" />
          <strong>{MODE.juliaDetect[0]}</strong>
          <small>{MODE.juliaDetect[1]}</small>
        </button>
      </div>
    </Dialog>
  );
}

function Games({ flow, act }: Props) {
  const { list, hint } = PROJECTS[flow.saved ?? "julia"];
  const scanning = flow.step === "scan";
  return (
    <Dialog
      overline={MODE.overline}
      title={list}
      onClose={() => act({ type: "close" })}
      onRefresh={() => act({ type: "detect" })}
    >
      {scanning ? (
        <div className={`${styles.body} ${styles.scan}`}>
          <AppIcon name="refresh" className={styles.turning} />
          <strong>{LIST.scanning}</strong>
          <small>{hint}</small>
        </div>
      ) : (
        <div className={styles.body} role="radiogroup" aria-label={list}>
          {(["all", "lunar"] as const).map((row) => (
            <button
              key={row}
              type="button"
              role="radio"
              aria-checked={flow.row === row}
              className={styles.row}
              onClick={() => act({ type: "row", row })}
            >
              <AppIcon name={row === "all" ? "layers" : "target"} />
              <span>
                <strong>{LIST[row][0]}</strong>
                <code>{LIST[row][1]}</code>
              </span>
            </button>
          ))}
        </div>
      )}
      <div className={styles.foot}>
        <button type="button" className={styles.quiet} onClick={() => act({ type: "back" })}>
          <AppIcon name="back" />
          {LIST.back}
        </button>
        <button
          type="button"
          className={styles.light}
          disabled={scanning}
          data-next={next(!scanning)}
          onClick={() => act({ type: "inject" })}
        >
          <AppIcon name={scanning ? "loader" : "zap"} className={scanning ? styles.turning : undefined} />
          {LIST.inject}
        </button>
      </div>
    </Dialog>
  );
}

function Run({ flow, act }: Props) {
  const done = flow.step === "done";
  const { part, text } = PROGRESS[flow.tick];
  return (
    <div
      className={`${styles.dialog} ${styles.run}`}
      role="dialog"
      aria-label={done ? RUN.doneTitle : RUN.title}
      tabIndex={-1}
    >
      <span className={styles.circle} data-done={next(done)}>
        <AppIcon name={done ? "done" : "shield"} />
      </span>
      <small className={styles.over}>{done ? RUN.done : RUN.overline}</small>
      <p className={styles.big}>{done ? RUN.doneTitle : RUN.title}</p>
      <p className={styles.what}>{done ? RUN.doneText : (text ?? PROJECTS[flow.saved ?? "julia"].wait)}</p>
      {done ? (
        <button type="button" className={styles.dark} data-next="" onClick={() => act({ type: "finish" })}>
          {RUN.close}
        </button>
      ) : (
        <span
          className={styles.bar}
          role="progressbar"
          aria-label={RUN.title}
          aria-valuenow={part}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <i style={{ width: `${part}%` }} />
        </span>
      )}
    </div>
  );
}

const SCREENS = { projects: Projects, files: Files, mode: Mode, scan: Games, list: Games, run: Run, done: Run };

function Panel({ flow, act }: Props) {
  const { label, launch } = PROJECTS[flow.saved ?? "julia"];
  const home = flow.step === "home";
  return (
    <div className={styles.panel}>
      <div className={styles.tiles}>
        <p>
          <small>{APP.injector[0]}</small>
          <code>{APP.injector[1]}</code>
          <small>{APP.injector[2]}</small>
        </p>
        <button type="button" onClick={() => act({ type: "open" })}>
          <small>{APP.minecraft[0]}</small>
          <code>{APP.minecraft[1]}</code>
          <small>{label}</small>
        </button>
      </div>
      <p className={styles.client}>
        <img src={asset("/media/zavz/grass.png")} width={30} height={30} alt="" />
        <span>
          <small>{APP.client[0]}</small>
          {APP.client[1]}
        </span>
        <AppIcon name="next" />
      </p>
      <div className={styles.tools}>
        <span>
          <AppIcon name="check" />
          {flow.loaded ? APP.verify : APP.check}
        </span>
        <button type="button" data-next={next(home && !flow.saved)} onClick={() => act({ type: "open" })}>
          <AppIcon name="file" />
          {APP.jar}
        </button>
      </div>
      <button
        type="button"
        className={styles.launch}
        data-next={next(home && Boolean(flow.saved))}
        onClick={() => act({ type: "launch" })}
      >
        <AppIcon name="play" />
        {launch}
      </button>
    </div>
  );
}

export function Window({ flow, act }: Props) {
  const Screen = flow.step in SCREENS ? SCREENS[flow.step as keyof typeof SCREENS] : null;
  return (
    <>
      <div className={styles.scene} inert={flow.step !== "home"}>
        <img src={asset("/media/zavz/app.webp")} width={1000} height={670} alt="" loading="lazy" />
        <Panel flow={flow} act={act} />
      </div>
      {Screen ? (
        <div className={styles.veil}>
          <Screen flow={flow} act={act} />
        </div>
      ) : null}
    </>
  );
}
