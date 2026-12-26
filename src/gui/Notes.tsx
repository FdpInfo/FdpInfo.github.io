"use client";

import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import styles from "./Hud.module.css";
import { displayName } from "./live";
import { useGui, type Note } from "./store";

const ICONS: Record<Note["kind"], string> = {
  on: "M5 12.500l4.500 4.500L19 7.500",
  off: "M6.500 6.500l11 11m0-11l-11 11",
  theme: "M12 4v.1M18 7.500v.1M19 14v.1M6 7.500v.1M5 14v.1M12 20a4 4 0 0 1 0-8",
  kill: "M5 5l14 14M19 5L5 19",
  panic: "M12 6v7m0 4v.1",
  cape: "M8 4h8l2 16H6z",
  teleport: "M5 12h13m-5-5l5 5-5 5",
  spam: "M5 6h14v9h-8l-4 4v-4H5z",
  help: "M12 4l2.400 5.200 5.600.6-4.200 3.800 1.200 5.600L12 16.400l-5 2.800 1.200-5.600L4 9.800l5.600-.6z",
};

function useText() {
  const { notes, support } = useT("common");
  return ({ kind, name }: Note): [string, string] => {
    const shown = displayName(name);
    switch (kind) {
      case "on":
        return [notes.module, fill(notes.on, { name: shown })];
      case "off":
        return [notes.module, fill(notes.off, { name: shown })];
      case "theme":
        return [notes.theme, fill(notes.themeSet, { name })];
      case "kill":
        return [notes.kill, notes.killed];
      case "cape":
        return [notes.cape, fill(notes.capeSet, { name })];
      case "teleport":
        return ["Teleport", notes.teleport];
      case "panic":
        return ["Panic", notes.panic];
      case "help":
        return [support.got, name];
      case "spam":
        return ["Spammer", notes.spam[Number(name) % notes.spam.length]];
    }
  };
}

export function Notes() {
  const notes = useGui((state) => state.notes);
  const text = useText();
  const last = notes.at(-1);
  return (
    <>
      <div className="sr" role="status">
        {last ? text(last)[1] : ""}
      </div>
      <div className={styles.notes} aria-hidden="true" data-hud="">
        {notes.map((note) => {
          const [title, body] = text(note);
          return (
            <div key={note.id} className={styles.note} data-kind={note.kind}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={ICONS[note.kind]} />
              </svg>
              <strong>{title}</strong>
              <span>{body}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}
