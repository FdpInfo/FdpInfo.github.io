"use client";

import { useCallback, useEffect, useState, type ComponentType, type ReactNode } from "react";
import { Effects } from "@/gui/Effects";
import { Notes } from "@/gui/Notes";
import {
  boot,
  closeDialog,
  nextTheme,
  openDialog,
  pressMenuKey,
  useChanging,
  useGui,
  type Dialog,
} from "@/gui/store";
import { useT } from "@/lib/i18n/client";
import { isTyping, letterOf } from "@/lib/keys";
import { stay } from "@/lib/theme";
import { useHashHistory } from "@/lib/useHashHistory";
import { Footer } from "./Footer";
import { PageReveal } from "./PageReveal";
import { Header } from "./Header";
import { Leave } from "./leave/Leave";
import { Menu } from "./Menu";
import { Tips } from "./Tips";

type Loaded = Exclude<Dialog, "menu" | "leave" | null>;

const DIALOGS: Record<Loaded, () => Promise<{ default: ComponentType }>> = {
  gui: () => import("@/gui/GuiDialog"),
  search: () => import("./Palette"),
  snake: () => import("@/gui/SnakeDialog"),
};

function useShortcuts() {
  useEffect(() => {
    const listening = new AbortController();
    const early = { capture: true, passive: true, signal: listening.signal };
    let alone = false;
    const spoil = () => {
      alone = false;
    };
    const down = (event: KeyboardEvent) => {
      alone = event.code === "ShiftRight" && !event.repeat;
      if ((event.ctrlKey || event.metaKey) && letterOf(event) === "k") {
        event.preventDefault();
        openDialog("search");
      }
    };
    const up = (event: KeyboardEvent) => {
      if (event.code === "ShiftRight" && alone) pressMenuKey(isTyping(event.target));
      alone = false;
    };
    window.addEventListener("keydown", down, { ...early, passive: false });
    window.addEventListener("keyup", up, early);
    window.addEventListener("pointerdown", spoil, early);
    window.addEventListener("wheel", spoil, early);
    return () => listening.abort();
  }, []);
}

function useCycle() {
  const changing = useChanging();
  const theme = useGui((state) => state.theme);
  const ready = useGui((state) => state.ready);
  useEffect(() => {
    if (!changing || !ready) return;
    let timer = 0;
    const turn = () => {
      const held = document.querySelector(
        "[data-hold]:is(:hover, :focus-within), [data-spinning]"
      );
      if (document.hidden || held) timer = window.setTimeout(turn, 1000);
      else nextTheme();
    };
    timer = window.setTimeout(turn, stay(theme));
    return () => window.clearTimeout(timer);
  }, [changing, ready, theme]);
}

function Dialogs() {
  const dialog = useGui((state) => state.dialog);
  const [ready, setReady] = useState<Partial<Record<Loaded, ComponentType>>>({});

  const load = useCallback(
    (name: Loaded) =>
      DIALOGS[name]().then((file) =>
        setReady((now) => (now[name] ? now : { ...now, [name]: file.default }))
      ),
    []
  );

  useEffect(() => {
    if (!dialog || dialog === "menu" || dialog === "leave") return;
    load(dialog).catch(() => closeDialog(dialog));
  }, [dialog, load]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const name of Object.keys(DIALOGS) as Loaded[]) load(name).catch(() => {});
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [load]);

  return Object.entries(ready).map(([name, Content]) => <Content key={name} />);
}

export function Shell({ children }: { children: ReactNode }) {
  const nav = useT("common").nav;
  useShortcuts();
  useCycle();
  useHashHistory();
  useEffect(() => boot(), []);

  return (
    <>
      <a className="btn skip" href="#main">
        {nav.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <PageReveal />
      <Footer />
      <Menu />
      <Dialogs />
      <Leave />
      <Effects />
      <Notes />
      <Tips />
    </>
  );
}

