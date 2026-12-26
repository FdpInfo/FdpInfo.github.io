"use client";

import { moveChoice } from "@/gui/ThemeStrip";
import { useT } from "@/lib/i18n/client";
import { RedoIcon, UndoIcon } from "./icons";
import { LAYOUTS, type LayoutName } from "./layouts";
import styles from "./Toolbar.module.css";
import type { Tools } from "./useDesk";

export function Toolbar({
  worn,
  canUndo,
  canRedo,
  editing,
  tools,
  onEdit,
}: {
  worn: LayoutName | null;
  canUndo: boolean;
  canRedo: boolean;
  editing: boolean;
  tools: Tools;
  onEdit: (editing: boolean) => void;
}) {
  const { bar } = useT("hud");
  return (
    <div className={styles.bar}>
      <div className={styles.layouts} role="radiogroup" aria-label={bar.layouts} onKeyDown={moveChoice}>
        {LAYOUTS.map((name, index) => (
          <button
            key={name}
            type="button"
            role="radio"
            aria-checked={name === worn}
            tabIndex={name === worn || (!worn && !index) ? 0 : -1}
            onClick={() => tools.wear(name)}
          >
            {bar[name]}
          </button>
        ))}
      </div>
      <div className={styles.tools}>
        <button
          type="button"
          aria-label={bar.undo}
          data-tip={bar.undo}
          aria-disabled={!canUndo}
          onClick={() => tools.travel("undo")}
        >
          <UndoIcon />
        </button>
        <button
          type="button"
          aria-label={bar.redo}
          data-tip={bar.redo}
          aria-disabled={!canRedo}
          onClick={() => tools.travel("redo")}
        >
          <RedoIcon />
        </button>
        <button
          type="button"
          role="switch"
          className={styles.editor}
          aria-checked={editing}
          onClick={() => onEdit(!editing)}
        >
          {bar.editor}
          <i aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
