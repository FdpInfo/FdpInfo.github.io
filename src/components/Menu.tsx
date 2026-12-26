"use client";

import Link from "next/link";
import { closeDialog, openDialog } from "@/gui/store";
import { ThemeSwitch } from "@/gui/ThemeSwitch";
import { useHref, useT } from "@/lib/i18n/client";
import { DISCORD } from "@/lib/links";
import { CloseIcon, DiscordIcon, GitHubIcon } from "./icons";
import { LanguageLinks } from "./LanguageMenu";
import styles from "./Menu.module.css";
import { Modal } from "./Modal";
import { NavLabel, useNav } from "./nav";

export function Menu() {
  const { nav } = useT("common");
  const href = useHref();
  const { product, items } = useNav();
  return (
    <Modal name="menu" label={nav.menu} className={styles.menu}>
      <button
        type="button"
        className={styles.close}
        aria-label={nav.close}
        onClick={() => closeDialog()}
      >
        <CloseIcon size={26} />
      </button>
      <nav aria-label={nav.label} className={styles.pages}>
        {items.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            aria-current={item.current ? "page" : undefined}
            onClick={() => closeDialog()}
          >
            <NavLabel item={item} />
          </Link>
        ))}
      </nav>
      {product.play ? (
        <Link className="btn" href={href(product.play)} onClick={() => closeDialog()}>
          {nav.tryIt}
        </Link>
      ) : (
        <button type="button" className="btn" onClick={() => openDialog("gui")}>
          ClickGUI
        </button>
      )}
      <ThemeSwitch name className={styles.colors} />
      <ul className={styles.languages} role="list" aria-label={nav.language}>
        <LanguageLinks onPick={() => closeDialog()} />
      </ul>
      <p className={styles.out}>
        <a href={DISCORD}>
          <DiscordIcon /> Discord
        </a>
        <a href={product.repo}>
          <GitHubIcon /> GitHub
        </a>
      </p>
    </Modal>
  );
}
