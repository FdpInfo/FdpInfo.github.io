"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { useLocale, useT } from "@/lib/i18n/client";
import { LOCALES, localePath } from "@/lib/i18n/config";
import { RemixIcon } from "./RemixIcon";
import styles from "./LanguageMenu.module.css";

export function LanguageLinks({ onPick }: { onPick?: () => void }) {
  const { locale, setLocale, keepLocale, path } = useLocale();
  return LOCALES.map(({ code, label, lang }) => (
    <li key={code}>
      <a
        href={asset(localePath(path, code))}
        lang={lang}
        hrefLang={lang}
        aria-current={code === locale ? "true" : undefined}
        onAuxClick={() => keepLocale(code)}
        onClick={(event) => {
          keepLocale(code);
          if (event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          onPick?.();
          setLocale(code);
        }}
      >
        {label}
        {code === locale ? <RemixIcon name="check" active /> : null}
      </a>
    </li>
  ));
}

export function LanguageMenu() {
  const { nav } = useT("common");
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const leave = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", leave);
    document.addEventListener("focusin", leave);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", leave);
      document.removeEventListener("focusin", leave);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className={styles.root} ref={root}>
      <button
        ref={button}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-label={`${nav.language}: ${LOCALES.find(({ code }) => code === locale)!.label}`}
        onClick={() => setOpen(!open)}
      >
        <RemixIcon name="global" active={open} />
        <span aria-hidden="true">{locale}</span>
        <span className={styles.chevron} aria-hidden="true" />
      </button>
      {open ? (
        <ul className={styles.list} role="list">
          <LanguageLinks onPick={() => setOpen(false)} />
        </ul>
      ) : null}
    </div>
  );
}
