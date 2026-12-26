"use client";

import Link from "next/link";
import { Fragment } from "react";
import { openDialog } from "@/gui/store";
import { useHref, useT } from "@/lib/i18n/client";
import { CLIENT_ISSUE_NEW, CLIENT_RELEASES, CLIENT_REPO, DISCORD, LUCAS, ZAVZ_REPO } from "@/lib/links";
import styles from "./Footer.module.css";
import { LanguageLinks } from "./LanguageMenu";

function Split({ text, slot }: { text: string; slot: React.ReactNode }) {
  const parts = text.split(/\{\w+\}/);
  return parts.map((part, index) => (
    <Fragment key={index}>
      {part}
      {index < parts.length - 1 ? slot : null}
    </Fragment>
  ));
}

export function Footer() {
  const { footer, targets, nav } = useT("common");
  const href = useHref();
  const pages = (list: [string, string][]) =>
    list.map(([path, label]) => (
      <li key={path}>
        <Link href={href(path)}>{label}</Link>
      </li>
    ));
  const links = (list: [string, string][]) =>
    list.map(([url, label]) => (
      <li key={url}>
        <a href={url}>{label}</a>
      </li>
    ));

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.columns}`}>
        <div>
          <h2>{footer.client}</h2>
          <ul role="list">
            {pages([
              ["/download/", targets.download],
              ["/modules/", targets.modules],
              ["/changelogs/", targets.changelogs],
            ])}
            {links([[CLIENT_RELEASES, targets.releases]])}
          </ul>
        </div>
        <div>
          <h2>{footer.project}</h2>
          <ul role="list">
            {pages([
              ["/community/", targets.community],
              ["/julia/", targets.julia],
              ["/donate/", targets.donate],
            ])}
            {links([[ZAVZ_REPO, targets.zavz]])}
          </ul>
        </div>
        <div>
          <h2>{targets.community}</h2>
          <ul role="list">
            {links([
              [DISCORD, "Discord"],
              [CLIENT_REPO, "GitHub"],
              [CLIENT_ISSUE_NEW, targets.bug],
              [LUCAS, "lucas-lima.xyz"],
            ])}
          </ul>
        </div>
        <div>
          <h2>{footer.legal}</h2>
          <ul role="list">
            {pages([
              ["/privacy/", targets.privacy],
              ["/tos/", targets.tos],
              ["/terms/", targets.terms],
              ["/refund/", targets.refund],
            ])}
          </ul>
        </div>
        <div>
          <h2>{nav.language}</h2>
          <ul role="list">
            <LanguageLinks />
          </ul>
        </div>
      </div>
      <button type="button" className={styles.word} onClick={() => openDialog("gui")} aria-label={nav.gui}>
        <span aria-hidden="true">FDP Client</span>
      </button>
      <div className={`wrap ${styles.end}`}>
        <p>
          <Split text={footer.rights} slot={<a href={LUCAS}>Zywl</a>} />
        </p>
        <p>{footer.disclaimer}</p>
        <p className={styles.hint}>
          <Split text={footer.hint} slot={<kbd className="key">{nav.rightShift}</kbd>} />
        </p>
      </div>
    </footer>
  );
}
