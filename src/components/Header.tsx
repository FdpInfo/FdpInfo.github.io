"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { openDialog } from "@/gui/store";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import styles from "./Header.module.css";
import { MenuIcon, SearchIcon } from "./icons";
import { LanguageMenu } from "./LanguageMenu";
import { Logo } from "./Logo";

export const NAV = [
  ["download", "/download/"],
  ["modules", "/modules/"],
  ["changelog", "/changelogs/"],
  ["julia", "/julia/"],
  ["community", "/community/"],
] as const;

export function Header() {
  const { nav } = useT("common");
  const { path } = useLocale();
  const href = useHref();
  const mark = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!mark.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting)
    );
    observer.observe(mark.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span ref={mark} className={styles.mark} aria-hidden="true" />
      <header className={styles.header} data-scrolled={scrolled || undefined}>
        <Link href={href("/")} className={styles.brand} aria-label={nav.home}>
          <Logo />
          <span aria-hidden="true">FDP Client</span>
        </Link>
        <nav className={styles.nav} aria-label={nav.label}>
          {NAV.map(([key, target]) => (
            <Link
              key={key}
              href={href(target)}
              aria-current={path === target ? "page" : undefined}
            >
              {nav[key]}
            </Link>
          ))}
        </nav>
        <div className={styles.tools}>
          <button
            type="button"
            className={styles.tool}
            aria-label={nav.searchAria}
            onClick={() => openDialog("search")}
          >
            <SearchIcon />
          </button>
          <LanguageMenu />
          <button
            type="button"
            className={`${styles.tool} ${styles.gui}`}
            aria-label={nav.gui}
            onClick={() => openDialog("gui")}
          >
            <span className="key">{nav.rightShift}</span>
          </button>
          <button
            type="button"
            className={`${styles.tool} ${styles.menu}`}
            aria-label={nav.menu}
            onClick={() => openDialog("menu")}
          >
            <MenuIcon size={24} />
          </button>
        </div>
      </header>
    </>
  );
}
