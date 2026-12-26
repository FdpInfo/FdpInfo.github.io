import { PROGRESS, PROJECTS, type Project, type Row } from "./app";

export type Step =
  | "home"
  | "projects"
  | "files"
  | "mode"
  | "scan"
  | "list"
  | "run"
  | "done"
  | "game";
export type Jar = "none" | "checking" | "ready" | "forge";

export type Flow = {
  guide: Project;
  step: Step;
  slot: Project;
  picked: Project;
  jars: Record<Project, Jar>;
  saved: Project | null;
  row: Row;
  tick: number;
  loaded: boolean;
  nudged: boolean;
  menu: boolean;
  when: string;
};

export type Action =
  | { type: "restart"; guide: Project }
  | { type: "open" | "save" | "close" | "launch" | "detect" | "found" | "back" | "inject" | "tick" | "finish" | "menu" }
  | { type: "browse" | "pick" | "checked"; project: Project }
  | { type: "choose"; project: Project | null; when: string }
  | { type: "row"; row: Row };

export function start(guide: Project): Flow {
  return {
    guide,
    step: "home",
    slot: guide,
    picked: "julia",
    jars: { fdp: "none", julia: "none" },
    saved: null,
    row: "all",
    tick: 0,
    loaded: false,
    nudged: false,
    menu: false,
    when: "",
  };
}

export function reduce(flow: Flow, action: Action): Flow {
  switch (action.type) {
    case "restart":
      return start(action.guide);
    case "open":
      return { ...flow, step: "projects", picked: flow.saved ?? flow.picked, nudged: false };
    case "pick":
      return { ...flow, picked: action.project };
    case "browse":
      return { ...flow, step: "files", slot: action.project };
    case "choose": {
      const project = action.project ?? flow.slot;
      return {
        ...flow,
        step: "projects",
        when: action.when,
        picked: project,
        guide: action.project ?? flow.guide,
        jars: { ...flow.jars, [project]: action.project ? "checking" : "forge" },
      };
    }
    case "checked":
      return { ...flow, jars: { ...flow.jars, [action.project]: "ready" } };
    case "save":
      return { ...flow, step: "home", saved: flow.picked, guide: flow.picked };
    case "close":
      return { ...flow, step: flow.step === "files" ? "projects" : "home" };
    case "launch":
      return flow.saved ? { ...flow, step: "mode" } : { ...flow, nudged: true };
    case "detect":
      return { ...flow, step: "scan" };
    case "found":
      return { ...flow, step: "list", row: PROJECTS[flow.saved ?? "julia"].row };
    case "row":
      return { ...flow, row: action.row };
    case "back":
      return { ...flow, step: "mode" };
    case "inject":
      return { ...flow, step: "run", tick: 0 };
    case "tick":
      return flow.tick < PROGRESS.length - 1
        ? { ...flow, tick: flow.tick + 1 }
        : { ...flow, step: "done", loaded: true };
    case "finish":
      return { ...flow, step: "game" };
    case "menu":
      return { ...flow, menu: !flow.menu };
  }
}

export function clicksDone({ step, picked, jars, saved }: Flow): number {
  switch (step) {
    case "home":
      return saved ? 4 : 0;
    case "projects":
      return jars[picked] === "ready" ? 3 : 1;
    case "files":
      return 2;
    case "mode":
      return 5;
    case "scan":
      return 6;
    case "list":
      return 6;
    default:
      return 7;
  }
}
