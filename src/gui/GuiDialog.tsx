"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { Modal } from "@/components/Modal";
import { Split } from "@/components/Split";
import { CATEGORIES, MODULES, modulesIn } from "@/lib/client-data";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { useDescriptions } from "@/lib/i18n/useDescriptions";
import { normalize } from "@/lib/search";
import { ClickGui, Explanation } from "./ClickGui";
import styles from "./GuiDialog.module.css";
import { ArrayList } from "./Hud";
import { displayName } from "./live";
import { closeDialog, useGui } from "./store";
import { ThemeStrip } from "./ThemeStrip";

function FullGui() {
  const { gui, nav } = useT("common");
  const about = useDescriptions();
  const theme = useGui((state) => state.theme);
  const [text, setText] = useState("");
  const [pointed, setPointed] = useState<string | null>(null);
  const query = normalize(useDeferredValue(text));

  const panels = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        category,
        names: modulesIn(category)
          .map(({ name }) => name)
          .filter((name) => normalize(name).includes(query)),
      })).filter(({ names }) => names.length),
    [query]
  );

  return (
    <>
      <div className={styles.bar}>
        <label className={styles.search}>
          <SearchIcon />
          <span className="sr">{gui.search}</span>
          <input
            type="search"
            placeholder={gui.search}
            autoComplete="off"
            spellCheck="false"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </label>
        <button type="button" className={styles.close} aria-label={nav.close} onClick={() => closeDialog()}>
          <CloseIcon size={24} />
        </button>
      </div>
      <div className={styles.panels} tabIndex={-1} data-focus="touch">
        {panels.length ? (
          <ClickGui panels={panels} about={about} total={MODULES.length} onPoint={setPointed} scroll />
        ) : (
          <p className={styles.empty} role="status">
            {fill(gui.noResults, { query: text })}
          </p>
        )}
      </div>
      <ArrayList className={styles.list} />
      <div className={styles.foot}>
        <p className={styles.about}>
          {pointed ? (
            <>
              <strong>{displayName(pointed)}</strong>{" "}
              <Explanation name={pointed} about={about} total={MODULES.length} />
            </>
          ) : (
            <>
              <span className="if-mouse">
                {gui.idle} {gui.keys}
              </span>
              <span className="if-touch">{gui.idleTouch}</span>
            </>
          )}
        </p>
        <div className={styles.wear}>
          <span>
            <Split text={gui.theme} slot={<strong>{theme}</strong>} />
          </span>
          <ThemeStrip />
        </div>
      </div>
    </>
  );
}

export default function GuiDialog() {
  const { gui } = useT("common");
  return (
    <Modal name="gui" label={gui.title} className={styles.dialog}>
      <FullGui />
    </Modal>
  );
}
