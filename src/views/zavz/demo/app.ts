export type Project = "fdp" | "julia";
export type Row = "all" | "lunar";

export const FOLDER = "C:\\Users\\Player\\Downloads\\";
export const FORGE_FILE = "FDPClient-b18.jar";

export const APP = {
  injector: ["Injector", "v1.0.0", "Stable"],
  minecraft: ["Minecraft", "1.8.9"],
  client: ["Select client", "Auto detect"],
  check: "Check files",
  verify: "Verify files",
  jar: "JAR",
  status: "Loaded into pid:18432 [pid] pid=18432",
};

export const PICKER = {
  overline: "Start loads",
  title: "Choose a project",
  placeholder: "Choose a JAR or enter its full path",
  checking: "Checking",
  ready: "Ready",
  missing: "No JAR",
  wrong: "Wrong file",
  note: "Restart Minecraft before switching projects.",
  cancel: "Cancel",
  save: "Save selection",
  forgeCard: {
    fdp: "Choose the current FDPClient Inject bundle for Lunar Client.",
    julia: "This file is not a Julia JAR. Choose the correct file.",
  },
  forgeDialog: "This is the Forge mod JAR. For Lunar, choose the FDPClient Inject download.",
};

export const PROJECTS = {
  julia: {
    label: "Julia",
    detail: "Effects, HUD and weapons for Minecraft 1.8.9",
    file: "julia-b2.jar",
    size: "79.7 MB",
    missing: "Choose the Julia JAR from any folder. Selected path:",
    launch: "Start",
    detect: "Detect",
    list: "Detect clients",
    hint: "Looking for LunarClient, CheatBreaker, Badlion, and more.",
    row: "all",
    wait: "Waiting for Minecraft to confirm the payload (up to 30 seconds)…",
  },
  fdp: {
    label: "FDPClient Inject",
    detail: "Client for Minecraft 1.8.9 | Lunar Client Compatible",
    file: "fdpclient-inject-b18.jar",
    size: "35.1 MB",
    missing: "Choose the FDPClient Inject JAR from any folder. Selected path:",
    launch: "Inject",
    detect: "Inject into running Lunar",
    list: "Select Lunar process",
    hint: "Looking for Lunar Client 1.8.9.",
    row: "lunar",
    wait: "Waiting for FDPClient Inject to finish loading (up to five minutes)…",
  },
} as const satisfies Record<Project, { row: Row } & Record<string, string>>;

export const FILES = [
  { name: PROJECTS.fdp.file, size: PROJECTS.fdp.size, project: "fdp" },
  { name: FORGE_FILE, size: "30.2 MB", project: null },
  { name: PROJECTS.julia.file, size: PROJECTS.julia.size, project: "julia" },
] as const;

export const MODE = {
  overline: "Native operation",
  fdpHelp:
    "Open Lunar Client 1.8.9 and inject from the menu, singleplayer, or multiplayer. Select the current FDPClient Inject JAR in the JAR window first.",
  fdpDll: "DLL: Bundled FDPClient Inject loader",
  fdpChoose: "Choose DLL",
  fdpWatch: "Watch next Lunar startup",
  juliaTitle: "Select injection mode",
  juliaManual: ["Manual", "Pick a local DLL payload with the secure native file picker."],
  juliaDetect: ["Detect", "Scan running Minecraft clients and inject into selected PIDs."],
};

export const LIST = {
  scanning: "Scanning Minecraft clients…",
  all: ["All", "Inject into every detected client (1 process)"],
  lunar: ["LunarClient · PID 18432", "javaw.exe · Lunar Client 1.8.9"],
  back: "Back",
  inject: "Inject",
};

export const RUN = {
  overline: "Protected native operation",
  title: "Injecting payload",
  done: "Operation complete",
  doneTitle: "Injection successful",
  doneText: "The payload was injected into the selected target process.",
  close: "Close",
};

export const PROGRESS: readonly { at: number; part: number; text: string | null }[] = [
  { at: 0, part: 5, text: "Preparing the injection request…" },
  { at: 350, part: 8, text: "Preparing the selected payload files…" },
  { at: 800, part: 15, text: "Resolving the native loader…" },
  { at: 1150, part: 18, text: "Checking selected game process 18432…" },
  { at: 1700, part: 22, text: "Checking whether the ZAVZ loader is already present…" },
  { at: 2250, part: 44, text: "Validating payload files…" },
  { at: 2900, part: 58, text: "Injecting the ZAVZ loader into the selected process…" },
  { at: 3600, part: 76, text: null },
  { at: 5200, part: 100, text: "Native injection completed." },
];
export const PROGRESS_END = 5850;
