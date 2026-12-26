"use client";

import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { displayName, moduleId } from "@/gui/live";
import { closeDialog, setOn, setTheme } from "@/gui/store";
import { MODULES, THEMES } from "@/lib/client-data";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { loadDescriptions, type Descriptions } from "@/lib/i18n/descriptions";
import { fill } from "@/lib/i18n/format";
import { PRODUCT_LIST, productAt } from "@/lib/products";
import { PAGES, PLACES, normalize, score, type Target } from "@/lib/search";
import { CloseIcon, SearchIcon } from "./icons";
import { Modal } from "./Modal";
import styles from "./Palette.module.css";

type Item = {
  id: string;
  label: string;
  hint?: string;
  swatch?: [string, string];
  score: number;
  run: () => void;
};

const LIMIT = 7;
const FIRST = 10;

function Search() {
  const common = useT("common");
  const { nav, palette, targets, categories } = common;
  const { locale, path } = useLocale();
  const router = useRouter();
  const href = useHref();
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  const [active, setActive] = useState(0);
  const [about, setAbout] = useState<Descriptions>({});
  const query = normalize(useDeferredValue(text));

  useEffect(() => {
    let current = true;
    loadDescriptions(locale).then((loaded) => current && setAbout(loaded));
    return () => {
      current = false;
    };
  }, [locale]);

  const groups = useMemo(() => {
    const go = (url: string) => () => {
      closeDialog();
      setOn("AutoWalk", false, true);
      if (url.startsWith("http")) window.location.assign(url);
      else router.push(href(url));
    };
    const rank = (items: Item[]) =>
      items
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, LIMIT);
    const fromTargets = (list: Target[], owner = ""): Item[] =>
      list.map(({ key, href: url, words }) => ({
        id: `${owner}-${key}`,
        label: owner && key === "home" ? owner : targets[key],
        score: query ? Math.max(score(query, targets[key], words), key === "home" ? score(query, owner) : 0) : 1,
        run: go(url),
      }));
    const here = productAt(path);
    const products = [here, ...PRODUCT_LIST.filter(({ key }) => key !== here.key)].map(({ key, name }) => {
      const all = fromTargets(PLACES[key], name);
      return { label: name, items: query ? rank(all) : key === here.key ? all.slice(0, FIRST) : all.slice(0, 1) };
    });
    const enough = query.length > 2 || /\p{Script=Han}/u.test(query);
    const modules: Item[] = query
      ? MODULES.map(({ name, category }) => ({
          id: name,
          label: displayName(name),
          hint: categories[category],
          score: score(query, name, enough ? about[name] : ""),
          run: go(`/modules/#${moduleId(name)}`),
        }))
      : [];
    const themes: Item[] = query
      ? THEMES.map((theme) => ({
          id: `theme-${theme.name}`,
          label: theme.name,
          swatch: [theme.from, theme.to] as [string, string],
          score: score(query, theme.name),
          run: () => {
            setTheme(theme.name);
            closeDialog();
          },
        }))
      : [];
    return [
      ...products,
      { label: palette.modules, items: rank(modules) },
      { label: palette.themes, items: rank(themes) },
      { label: palette.pages, items: rank(fromTargets(query ? PAGES : PAGES.slice(0, 3))) },
    ]
      .filter(({ items }) => items.length)
      .sort((a, b) => b.items[0].score - a.items[0].score);
  }, [about, categories, href, palette, path, query, router, targets]);

  const items = groups.flatMap((group) => group.items);
  const selected = Math.min(active, items.length - 1);

  useEffect(() => {
    list.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [selected, items.length]);

  const keys = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && items.length) {
      event.preventDefault();
      setActive((selected + step + items.length) % items.length);
    } else if (event.key === "Enter" && items[selected]) {
      event.preventDefault();
      items[selected].run();
    }
  };

  return (
    <div className={styles.box}>
      <label className={styles.field}>
        <SearchIcon size={24} />
        <span className="sr">{palette.label}</span>
        <input
          autoFocus
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}-list`}
          aria-activedescendant={items[selected] ? `${id}-${selected}` : undefined}
          autoComplete="off"
          spellCheck="false"
          placeholder={palette.placeholder}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setActive(0);
          }}
          onKeyDown={keys}
        />
      </label>
      <button type="button" className={styles.close} aria-label={nav.close} onClick={() => closeDialog()}>
        <CloseIcon size={24} />
      </button>
      <div ref={list} id={`${id}-list`} role="listbox" aria-label={palette.results} className={styles.list}>
        {groups.map(({ label, items: rows }) => (
          <div key={label} role="group" aria-label={label}>
            <p className={styles.group} aria-hidden="true">
              {label}
            </p>
            {rows.map((item) => {
              const index = items.indexOf(item);
              return (
                <div
                  key={item.id}
                  id={`${id}-${index}`}
                  role="option"
                  aria-selected={index === selected}
                  className={styles.row}
                  onClick={item.run}
                  onPointerMove={() => setActive(index)}
                >
                  {item.swatch ? (
                    <i style={{ background: `linear-gradient(135deg, ${item.swatch.join(",")})` }} />
                  ) : null}
                  {item.label}
                  {item.hint ? <span>{item.hint}</span> : null}
                </div>
              );
            })}
          </div>
        ))}
        {items.length ? null : (
          <p className={styles.empty} role="status">
            {fill(palette.empty, { query: text })}
          </p>
        )}
      </div>
      <p className={styles.keys} aria-hidden="true">
        <span className="key">↑ ↓</span> {palette.navigate}
        <span className="key">Enter</span> {palette.open}
        <span className="key">Esc</span> {palette.close}
      </p>
    </div>
  );
}

export default function Palette() {
  const { palette } = useT("common");
  return (
    <Modal name="search" label={palette.label} className={styles.dialog}>
      <Search />
    </Modal>
  );
}
