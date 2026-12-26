"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { Effects } from "@/gui/Effects";
import { Notes } from "@/gui/Notes";
import { boot, openDialog, useGui, type Dialog } from "@/gui/store";
import { useT } from "@/lib/i18n/client";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Menu } from "./Menu";

const DIALOGS: [Exclude<Dialog, null>, ComponentType][] = [
  ["gui", dynamic(() => import("@/gui/GuiDialog"), { ssr: false })],
  ["search", dynamic(() => import("./Palette"), { ssr: false })],
  ["snake", dynamic(() => import("@/gui/SnakeDialog"), { ssr: false })],
];

function typing(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
  );
}

function useShortcuts() {
  useEffect(() => {
    let alone = false;
    const down = (event: KeyboardEvent) => {
      alone = event.code === "ShiftRight" && !event.repeat;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openDialog("search");
      }
    };
    const up = (event: KeyboardEvent) => {
      if (event.code === "ShiftRight" && alone && !typing(event.target)) {
        openDialog("gui");
      }
      alone = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);
}

function Dialogs() {
  const dialog = useGui((state) => state.dialog);
  const [seen, setSeen] = useState<readonly string[]>([]);
  if (dialog && !seen.includes(dialog)) setSeen([...seen, dialog]);
  return DIALOGS.map(([name, Content]) =>
    seen.includes(name) ? <Content key={name} /> : null
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const nav = useT("common").nav;
  useShortcuts();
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
      <Footer />
      <Menu />
      <Dialogs />
      <Effects />
      <Notes />
    </>
  );
}
