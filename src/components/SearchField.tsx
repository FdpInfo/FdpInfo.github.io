import { CloseIcon, SearchIcon } from "./icons";
import styles from "./SearchField.module.css";

export function SearchField({
  label,
  clear,
  value,
  onChange,
}: {
  label: string;
  clear: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className={styles.search}>
      <SearchIcon size={22} />
      <span className="sr">{label}</span>
      <input
        type="text"
        inputMode="search"
        placeholder={label}
        autoComplete="off"
        spellCheck="false"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value ? (
        <button type="button" aria-label={clear} onClick={() => onChange("")}>
          <CloseIcon size={20} />
        </button>
      ) : null}
    </label>
  );
}
