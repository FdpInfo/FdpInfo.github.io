"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { openDialog } from "@/gui/store";
import { ThemeSwitch } from "@/gui/ThemeSwitch";
import { asset } from "@/lib/asset";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import styles from "./Header.module.css";
import { MenuIcon, SearchIcon } from "./icons";
import { LanguageMenu } from "./LanguageMenu";
import { Logo } from "./Logo";
import { Tag } from "./Tag";

export const NAV = [
  { key: "download", path: "/download/" },
  { key: "modules", path: "/modules/" },
  { key: "changelog", path: "/changelogs/" },
  { key: "julia", path: "/julia/", icon: "/media/julia/icon.webp" },
  { key: "zavz", path: "/zavz/", icon: "/media/zavz/icon.webp" },
  { key: "community", path: "/community/" },
] as const;

export function NavLabel({ item }: { item: (typeof NAV)[number] }) {
  const { nav } = useT("common");
  if (!("icon" in item)) return nav[item.key];
  return (
    <>
      <img src={asset(item.icon)} width={26} height={26} alt="" />
      {nav[item.key]} <Tag>{nav.new}</Tag>
    </>
  );
}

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
        <Link href={href("/")} className={styles.brand} aria-label={nav.home} data-plain="">
          <Logo className={styles.logo} />
          <span aria-hidden="true">FDP Client</span>
        </Link>
        <nav className={styles.nav} aria-label={nav.label}>
          {NAV.map((item) => (
            <Link
              key={item.key}
              href={href(item.path)}
              aria-current={path === item.path ? "page" : undefined}
            >
              <NavLabel item={item} />
            </Link>
          ))}
        </nav>
        <div className={styles.tools}>
          <ThemeSwitch className={styles.colors} />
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
            aria-label={`${nav.gui} (${nav.rightShift})`}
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
