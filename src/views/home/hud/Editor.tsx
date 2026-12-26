"use client";

import { useRef, useState } from "react";
import styles from "./Editor.module.css";
import { DOCKED, useMedia } from "./hooks";
import { Panel } from "./Panel";
import { carried, Stage } from "./Stage";
import { Toolbar } from "./Toolbar";
import { useDesk } from "./useDesk";
import { useGrab } from "./useGrab";
import { useKeys } from "./useKeys";
import { useWheel } from "./useWheel";

export default function Editor() {
  const stage = useRef<HTMLDivElement>(null);
  const docked = useMedia(DOCKED);
  const [editing, setEditing] = useState(true);
  const { state, screen, targets, chosen, latest, modules, moving, message, tools } = useDesk(stage, docked);
  const { held, handlers, ...grab } = useGrab(stage, latest, tools);
  const press = useKeys(latest, tools, editing, grab);
  useWheel(stage, latest, tools, grab.isHolding);

  const { now, past, future, creating, touched } = state;
  const panel =
    editing && screen ? (
      <Panel
        screen={screen}
        docked={docked}
        creating={creating}
        pieces={now.pieces}
        target={chosen && carried(chosen, held, screen)}
        holding={held !== null}
        modules={modules}
        tools={tools}
      />
    ) : null;

  return (
    <div className={styles.editor} onKeyDown={press}>
      <Toolbar
        worn={now.name}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        editing={editing}
        tools={tools}
        onEdit={setEditing}
      />
      <Stage
        stage={stage}
        screen={screen}
        targets={targets}
        chosen={chosen}
        held={held}
        editing={editing}
        hinting={moving && !touched}
        {...(editing ? handlers : null)}
      >
        {docked ? null : panel}
      </Stage>
      {docked ? <div className={styles.dock}>{panel}</div> : null}
      <p className="sr" role="status">
        {message}
      </p>
    </div>
  );
}
