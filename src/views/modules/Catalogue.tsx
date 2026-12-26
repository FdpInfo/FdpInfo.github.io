"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { DownloadIcon } from "@/components/icons";
import { Scene } from "@/components/Scene";
import { SearchField } from "@/components/SearchField";
import { CategoryIcon } from "@/gui/icons";
import { LIVE_NAMES, displayName, isActionName, moduleId } from "@/gui/live";
import { toggle, useGui, useOn } from "@/gui/store";
import { CATEGORIES, MODULES, modulesIn } from "@/lib/client-data";
import { useHref, useT } from "@/lib/i18n/client";
import type { Descriptions } from "@/lib/i18n/descriptions";
import { fill } from "@/lib/i18n/format";
import { useDescriptions } from "@/lib/i18n/useDescriptions";
import { CLIENT_REPO } from "@/lib/links";
import { normalize } from "@/lib/search";
import styles from "./Catalogue.module.css";

function Switch({ name }: { name: string }) {
  const text = useT("modules");
  const { here } = useT("common");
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
      <span>{fill((here as Record<string, string>)[name], { count: MODULES.length })}</span>
    </span>
  );
}

export function Catalogue({ about: first, commit }: { about: Descriptions; commit: string }) {
  const text = useT("modules");
  const { categories } = useT("common");
  const href = useHref();
  const about = useDescriptions(first);
  const [search, setSearch] = useState("");
  const query = normalize(useDeferredValue(search));
  const searching = useGui((state) => state.dialog === "search");

  useEffect(() => {
    if (searching) setSearch("");
  }, [searching]);

  const groups = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        category,
        modules: modulesIn(category).filter(
          ({ name }) =>
            !query ||
            normalize(name).includes(query) ||
            normalize(about[name] ?? "").includes(query)
        ),
      })),
    [about, query]
  );
  const found = groups.reduce((sum, { modules }) => sum + modules.length, 0);

  return (
    <>
      <Scene name="fight">
        <h1 className="title">{text.title}</h1>
        <p className="lead">{fill(text.lead, { count: MODULES.length })}</p>
      </Scene>
      <div className={styles.bar}>
        <div className="wrap">
          <SearchField label={text.search} clear={text.clear} value={search} onChange={setSearch} />
          <nav aria-label={text.categories}>
            {groups.map(({ category, modules }) => (
              <a
                key={category}
                href={modules.length ? `#${category}` : undefined}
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
        {query ? fill(text.found, { count: found, total: MODULES.length }) : ""}
      </p>
      <div className={`wrap ${styles.groups}`}>
        {found ? null : (
          <p className={styles.none}>{fill(text.none, { query: search })}</p>
        )}
        {groups.map(({ category, modules }) =>
          modules.length ? (
            <section key={category} id={category} className={styles.group}>
              <h2 className="title title--mid">
                {categories[category]} <span>{modules.length}</span>
              </h2>
              <ul role="list">
                {modules.map(({ name }) => (
                  <li key={name} id={moduleId(name)} tabIndex={-1}>
                    <h3 translate="no">
                      <a href={`#${moduleId(name)}`}>{displayName(name)}</a>
                    </h3>
                    <p>{about[name]}</p>
                    {LIVE_NAMES.has(name) ? <Switch name={name} /> : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null
        )}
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
