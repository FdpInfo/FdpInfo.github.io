"use client";

import Link from "next/link";
import { openDialog } from "@/gui/store";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { DISCORD, LUCAS } from "@/lib/links";
import { PRODUCT_LIST, productAt } from "@/lib/products";
import styles from "./Footer.module.css";
import { LanguageLinks } from "./LanguageMenu";
import { Logo } from "./Logo";
import { Split } from "./Split";

export function Footer() {
  const { footer, targets, nav } = useT("common");
  const href = useHref();
  const { path } = useLocale();
  const product = productAt(path);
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
        <Logo large className={styles.logo} />
        {PRODUCT_LIST.map(({ key, name, home, tabs, repo }) => (
          <div key={key}>
            <h2>
              <Link href={href(home)}>{name}</Link>
            </h2>
            <ul role="list">
              {tabs.map(({ key: tab, path, hash = "" }) => (
                <li key={tab}>
                  <Link href={`${href(path)}${hash}`}>{nav[tab]}</Link>
                </li>
              ))}
              {links([[repo, "GitHub"]])}
            </ul>
          </div>
        ))}
        <div>
          <h2>{targets.community}</h2>
          <ul role="list">
            {product.community === product.support ? null : pages([[product.community, targets.community]])}
            {pages([[product.support, targets.support]])}
            {links([
              [DISCORD, "Discord"],
              [product.bug, targets.bug],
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
      {product.play ? (
        <Link href={href(product.play)} className={styles.word} aria-label={`${product.name}: ${nav.tryIt}`} data-word={product.key}>
          <span aria-hidden="true">{product.name}</span>
        </Link>
      ) : (
        <button type="button" className={styles.word} onClick={() => openDialog("gui")} aria-label={`${product.name}: ${nav.gui}`}>
          <span aria-hidden="true">{product.name}</span>
        </button>
      )}
      <div className={styles.end}>
        <p>
          <Split text={footer.rights} slot={<a href={LUCAS}>Zywl</a>} />
        </p>
        <p>{fill(footer.disclaimer, { name: product.name })}</p>
        {product.play ? null : (
          <p className={styles.hint}>
            <Split text={footer.hint} slot={<kbd className="key">{nav.rightShift}</kbd>} />
          </p>
        )}
      </div>
    </footer>
  );
}
