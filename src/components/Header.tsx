"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { openDialog } from "@/gui/store";
import { ThemeSwitch } from "@/gui/ThemeSwitch";
import { asset } from "@/lib/asset";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import styles from "./Header.module.css";
import { GitHubIcon, MenuIcon, SearchIcon } from "./icons";
import { LanguageMenu } from "./LanguageMenu";
import { Logo } from "./Logo";
import { NavLabel, useNav } from "./nav";

export function Header() {
  const { nav } = useT("common");
  const { path } = useLocale();
  const href = useHref();
  const { product, items } = useNav();
  const own = product.key !== "fdp";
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
          {own ? null : <span aria-hidden="true">FDP Client</span>}
        </Link>
        {own ? (
          <Link
            href={href(product.home)}
            className={`${styles.brand} ${styles.product}`}
            aria-current={path === product.home ? "page" : undefined}
          >
            <img src={asset(product.icon)} width={30} height={30} alt="" />
            {product.name}
          </Link>
        ) : null}
        <nav className={styles.nav} aria-label={nav.label}>
          {items.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={item.current ? "page" : undefined}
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
          <a
            className={styles.github}
            href={product.repo}
            aria-label={fill(nav.github, { name: product.name })}
          >
            <GitHubIcon size={22} />
            <span aria-hidden="true">GitHub</span>
          </a>
          {product.play ? (
            <Link className={`${styles.tool} ${styles.gui}`} href={href(product.play)}>
              <span className="key">{nav.tryIt}</span>
            </Link>
          ) : (
            <button
              type="button"
              className={`${styles.tool} ${styles.gui}`}
              aria-label={`${nav.gui} (${nav.rightShift})`}
              onClick={() => openDialog("gui")}
            >
              <span className="key">{nav.rightShift}</span>
            </button>
          )}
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
