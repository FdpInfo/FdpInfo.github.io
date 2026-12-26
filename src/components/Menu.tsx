"use client";

import Link from "next/link";
import { closeDialog, openDialog } from "@/gui/store";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { CLIENT_REPO, DISCORD } from "@/lib/links";
import { NAV } from "./Header";
import { CloseIcon, DiscordIcon, GitHubIcon } from "./icons";
import { LanguageLinks } from "./LanguageMenu";
import styles from "./Menu.module.css";
import { Modal } from "./Modal";

export function Menu() {
  const { nav } = useT("common");
  const { path } = useLocale();
  const href = useHref();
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
        {NAV.map(([key, target]) => (
          <Link
            key={key}
            href={href(target)}
            aria-current={path === target ? "page" : undefined}
            onClick={() => closeDialog()}
          >
            {nav[key]}
          </Link>
        ))}
      </nav>
      <button type="button" className="btn" onClick={() => openDialog("gui")}>
        ClickGUI
      </button>
      <ul className={styles.languages} role="list" aria-label={nav.language}>
        <LanguageLinks onPick={() => closeDialog()} />
      </ul>
      <p className={styles.out}>
        <a href={DISCORD}>
          <DiscordIcon /> Discord
        </a>
        <a href={CLIENT_REPO}>
          <GitHubIcon /> GitHub
        </a>
      </p>
    </Modal>
  );
}
