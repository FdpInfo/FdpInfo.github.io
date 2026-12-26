import { useRef } from "react";
import { CloseIcon, SearchIcon } from "./icons";
import styles from "./SearchField.module.css";

export function SearchField({
  label,
  clear,
  value,
  onChange,
  onFocus,
}: {
  label: string;
  clear: string;
  value: string;
  onChange: (value: string) => void;
  onFocus?: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <label className={styles.search}>
      <SearchIcon size={22} />
      <span className="sr">{label}</span>
      <input
        ref={input}
        type="text"
        inputMode="search"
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
