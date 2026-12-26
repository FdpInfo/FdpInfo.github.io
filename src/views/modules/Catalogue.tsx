"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import { DownloadIcon } from "@/components/icons";
import { Scene } from "@/components/Scene";
import { SearchField } from "@/components/SearchField";
import { CategoryIcon } from "@/gui/icons";
import { LIVE_NAMES, displayName, isActionName, moduleId } from "@/gui/live";
import { useOptionNames } from "@/gui/options/data";
import { Options } from "@/gui/options/Options";
import { toggle, useGui, useOn } from "@/gui/store";
import { CATEGORIES, MODULES, OPTION_COUNT, modulesIn, type Module } from "@/lib/client-data";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import type { Descriptions } from "@/lib/i18n/descriptions";
import { fill, number } from "@/lib/i18n/format";
import { useDescriptions } from "@/lib/i18n/useDescriptions";
import { CLIENT_REPO } from "@/lib/links";
import { normalize } from "@/lib/search";
import { useReading } from "@/lib/useReading";
import styles from "./Catalogue.module.css";

function Switch({ name }: { name: string }) {
  const text = useT("modules");
  const { here, gui } = useT("common");
  const on = useOn(name);
  const action = isActionName(name);
  return (
    <span className={styles.live}>
      <button
        type="button"
        className={styles.switch}
        aria-label={action ? fill(text.use, { name: displayName(name) }) : displayName(name)}
        aria-pressed={action ? undefined : on}
        onClick={() => toggle(name)}
      >
        <i />
      </button>
      <span>
        {fill(gui.here, {
          text: fill((here as Record<string, string>)[name], { count: MODULES.length }),
        })}
      </span>
    </span>
  );
}

const NONE: readonly string[] = [];
const SHOWN = 4;
const LEAST = 3;

function Card({
  module: { name, options },
  about,
  query,
  found,
}: {
  module: Module;
  about: string;
  query: string;
  found: readonly string[];
}) {
  const text = useT("modules");
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLLIElement>(null);
  const id = useId();

  const flip = () => {
    setOpen(!open);
    if (open) return;
    requestAnimationFrame(() => {
      const box = sheet.current?.getBoundingClientRect();
      if (box && box.top > window.innerHeight - 220) {
        sheet.current!.scrollIntoView({ block: "center" });
      }
    });
  };

  return (
    <>
      <li
        id={moduleId(name)}
        tabIndex={-1}
        data-open={open || undefined}
        onFocus={({ target, currentTarget }) => {
          if (target === currentTarget && window.location.hash === `#${target.id}`) setOpen(true);
        }}
      >
        <div className={styles.head}>
          <h3 translate="no">
            <a href={`#${moduleId(name)}`}>{displayName(name)}</a>
          </h3>
          {options ? (
            <button
              type="button"
              className={styles.more}
              aria-expanded={open}
              aria-controls={open ? id : undefined}
              aria-label={`${displayName(name)}. ${fill(text.options, { count: options })}`}
              onClick={flip}
            >
              {fill(text.options, { count: options })}
              <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
                <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          ) : null}
        </div>
        <p>{about}</p>
        {LIVE_NAMES.has(name) ? <Switch name={name} /> : null}
        {found.length ? (
          <span className={styles.found} translate="no">
            {found.slice(0, SHOWN).join(", ")}
            {found.length > SHOWN ? ` +${found.length - SHOWN}` : ""}
          </span>
        ) : null}
      </li>
      {open ? (
        <li ref={sheet} id={id} className={styles.sheet}>
          <Options name={name} query={query} wide />
        </li>
      ) : null}
    </>
  );
}

export function Catalogue({ about: first, commit }: { about: Descriptions; commit: string }) {
  const text = useT("modules");
  const { categories } = useT("common");
  const href = useHref();
  const { locale } = useLocale();
  const about = useDescriptions(first);
  const [search, setSearch] = useState("");
  const query = normalize(useDeferredValue(search));
  const [wanted, setWanted] = useState(false);
  const names = useOptionNames(wanted);
  const searching = useGui((state) => state.dialog === "search");

  useEffect(() => {
    if (searching) setSearch("");
  }, [searching]);

  useEffect(() => {
    const reach = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target === document.activeElement) target?.blur();
      target?.focus({ preventScroll: true });
    };
    reach();
    window.addEventListener("hashchange", reach);
    return () => window.removeEventListener("hashchange", reach);
  }, []);

  const found = useMemo(() => {
    if (query.length < LEAST || !names) return new Map<string, string[]>();
    return new Map(
      [...names].map(([name, options]) => [
        name,
        options.filter((option) => normalize(option).includes(query)),
      ])
    );
  }, [names, query]);

  const groups = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        category,
        modules: modulesIn(category).filter(
          ({ name }) =>
            !query ||
            normalize(name).includes(query) ||
            normalize(about[name] ?? "").includes(query) ||
            found.get(name)?.length
        ),
      })),
    [about, found, query]
  );
  const matches = groups.reduce((sum, { modules }) => sum + modules.length, 0);
  const [reading, nav] = useReading(CATEGORIES, matches);

  return (
    <>
      <Scene name="fight">
        <h1 className="title">{text.title}</h1>
        <p className="lead">
          {fill(text.lead, { count: MODULES.length, options: number(OPTION_COUNT, locale) })}
        </p>
      </Scene>
      <div>
        <div className={styles.bar}>
          <div className="wrap">
            <SearchField
              label={text.search}
              value={search}
              onChange={setSearch}
              onFocus={() => setWanted(true)}
            />
            <nav ref={nav} aria-label={text.categories}>
              {groups.map(({ category, modules }) => (
                <a
                  key={category}
                  href={modules.length ? `#${category}` : undefined}
                  aria-current={category === reading ? "true" : undefined}
                  aria-disabled={!modules.length || undefined}
                  data-empty={!modules.length || undefined}
                >
                  <CategoryIcon category={category} />
                  {categories[category]}
                  <span>{modules.length}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
        <p className="sr" role="status">
          {query ? fill(text.found, { count: matches, total: MODULES.length }) : ""}
        </p>
        <div className={`wrap ${styles.groups}`}>
          {matches ? null : (
            <p className={styles.none}>{fill(text.none, { query: search })}</p>
          )}
          {groups.map(({ category, modules }) =>
            modules.length ? (
              <section key={category} id={category} className={styles.group}>
                <h2 className="title title--mid">
                  {categories[category]} <span>{modules.length}</span>
                </h2>
                <ul role="list">
                  {modules.map((module) => (
                    <Card
                      key={module.name}
                      module={module}
                      about={about[module.name] ?? ""}
                      query={query.length < LEAST ? "" : query}
                      found={found.get(module.name) ?? NONE}
                    />
                  ))}
                </ul>
              </section>
            ) : null
          )}
        </div>
      </div>
      <section className={`raised ${styles.end}`}>
        <div className="wrap">
          <Link className="btn" href={href("/download/")}>
            <DownloadIcon size={24} />
            {text.download}
          </Link>
          <p>
            <a href={`${CLIENT_REPO}/tree/${commit}`}>{fill(text.source, { commit: commit.slice(0, 7) })}</a>
          </p>
        </div>
      </section>
    </>
  );
}
