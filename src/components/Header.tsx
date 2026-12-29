"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { openDialog } from "@/gui/store";
import { ThemeSwitch } from "@/gui/ThemeSwitch";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { onSight } from "@/lib/sight";
import styles from "./Header.module.css";
import { RemixIcon } from "./RemixIcon";
import { LanguageMenu } from "./LanguageMenu";
import { Logo } from "./Logo";
import { NavLabel, useNav } from "./nav";

const sectionIcons: Record<string, string> = {
  download: "download",
  modules: "apps",
  features: "apps",
  changelog: "calendar-event",
};

export function Header() {
  const { nav } = useT("common");
  const { path } = useLocale();
  const href = useHref();
  const { product, items } = useNav();
  const own = product.key !== "fdp";
  const mark = useRef<HTMLSpanElement>(null);
  const forks = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!mark.current) return;
    return onSight(mark.current, ({ isIntersecting }) => setScrolled(!isIntersecting));
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const dismiss = (event: PointerEvent) => {
      if (!forks.current?.contains(event.target as Node)) setExpanded(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpanded(false);
        forks.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);
  useEffect(() => setExpanded(false), [path]);

  const products = items.filter((item) => item.icon);
  const links = items.filter((item) => !item.icon);
  const primary = links.filter((item) => item.key !== "community" && item.key !== "changelog");
  const secondary = links.filter((item) => item.key === "changelog");
  return (
    <>
      <span ref={mark} className={styles.mark} aria-hidden="true" />
      <header className={styles.header} data-scrolled={scrolled || undefined}>
        <Link href={href("/")} className={styles.brand} aria-label={nav.home} data-plain="">
          <Logo className={styles.logo} />
          {own ? product.name : "FDP Client"}
        </Link>
        <nav className={styles.nav} aria-label={nav.label}>
          {primary.map((item) => (
            <Link key={item.key} href={item.href} aria-current={item.current ? "page" : undefined}>
              <RemixIcon name={sectionIcons[item.key] ?? "apps"} active={item.current} /><NavLabel item={item} />
            </Link>
          ))}
          {products.length > 0 && (
            <div ref={forks} className={styles.forks}
              onMouseEnter={() => setExpanded(true)}
              onMouseLeave={() => { if (!forks.current?.contains(document.activeElement)) setExpanded(false); }}
              onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false); }}>
              <button type="button" className={styles.forkButton} aria-expanded={expanded}
                aria-controls="fork-links" onClick={(event) => setExpanded((open) => event.detail > 0 ? true : !open)}>
                <RemixIcon name="book-open" active={expanded || product.key !== "fdp"} /> {nav.forks} <span className={styles.chevron} />
              </button>
              {expanded && <div id="fork-links" className={styles.dropdown}>
                {products.map((item) => <Link key={item.key} href={item.href} aria-current={path === item.href ? "page" : undefined} onClick={() => setExpanded(false)}>
                  <RemixIcon name={item.key === "zavz" ? "seedling" : item.key === "julia" ? "gamepad" : "apps"} active={path === item.href} />{item.label}
                </Link>)}
              </div>}
            </div>
          )}
          {secondary.map((item) => (
            <Link key={item.key} href={item.href} aria-current={item.current ? "page" : undefined}>
              <RemixIcon name={sectionIcons[item.key] ?? "apps"} active={item.current} /><NavLabel item={item} />
            </Link>
          ))}
          {links.filter((item) => item.key === "community").map((item) => (
            <Link key={item.key} href={item.href} aria-current={item.current ? "page" : undefined}>
              <RemixIcon name="group" active={item.current} /><NavLabel item={item} />
            </Link>
          ))}
        </nav>
        <div className={styles.tools}>
          <ThemeSwitch className={styles.colors} />
          <button type="button" className={styles.tool} aria-label={nav.searchAria} onClick={() => openDialog("search")}><RemixIcon name="search" /></button>
          <LanguageMenu />
          <a className={styles.github} href={product.repo} aria-label={fill(nav.github, { name: product.name })}><RemixIcon name="github" /></a>
          {product.play ? (
            <Link className={styles.gui} href={href(product.play)}>{nav.tryIt}</Link>
          ) : (
            <button type="button" className={styles.gui} aria-label={`${nav.gui} (${nav.rightShift})`} onClick={() => openDialog("gui")}>{nav.rightShift}</button>
          )}
          <button type="button" className={`${styles.tool} ${styles.menu}`} aria-label={nav.menu} onClick={() => openDialog("menu")}><RemixIcon name="menu-3" /></button>
        </div>
      </header>
    </>
  );
}
