"use client";

import { CloseIcon } from "@/components/icons";
import { Modal } from "@/components/Modal";
import { useT } from "@/lib/i18n/client";
import styles from "./SnakeDialog.module.css";
import { SnakeGame } from "./SnakeGame";
import { closeDialog } from "./store";

export default function SnakeDialog() {
  const { snake, nav } = useT("common");
  return (
    <Modal name="snake" label={snake.title} className={styles.dialog}>
      <div className={styles.head}>
        <strong>{snake.title}</strong>
        <button type="button" aria-label={nav.close} onClick={() => closeDialog()}>
          <CloseIcon />
        </button>
      </div>
      <div className={styles.body}>
        <SnakeGame autoFocus />
      </div>
    </Modal>
  );
}
