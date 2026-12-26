"use client";

import { useRef } from "react";
import { useT } from "@/lib/i18n/client";
import { CloseIcon, SearchIcon } from "./icons";
import styles from "./SearchField.module.css";

export function SearchField({
  label,
  value,
  onChange,
  onFocus,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onFocus?: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const { clear } = useT("common").gui;
  return (
    <label className={styles.search}>
      <SearchIcon size={22} />
      <input
        ref={input}
        type="text"
        inputMode="search"
        aria-label={label}
        placeholder={label}
        autoComplete="off"
        spellCheck="false"
        value={value}
        onFocus={onFocus}
        onChange={(event) => onChange(event.target.value)}
      />
      {value ? (
        <button
          type="button"
          aria-label={clear}
          onClick={() => {
            onChange("");
            input.current?.focus();
          }}
        >
          <CloseIcon size={20} />
        </button>
      ) : null}
    </label>
  );
}
