"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { LoopVideo } from "@/components/LoopVideo";
import { Scene } from "@/components/Scene";
import { SearchField } from "@/components/SearchField";
import { Support } from "@/components/Support";
import { moduleId } from "@/gui/live";
import { anchor } from "@/lib/anchors";
import { asset } from "@/lib/asset";
import type { ChangeType, Version } from "@/lib/changelog";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { htmlLang } from "@/lib/i18n/config";
import { fill, number } from "@/lib/i18n/format";
import { mentions } from "@/lib/mentions";
import { PRODUCT_LIST, PRODUCTS, type ProductKey } from "@/lib/products";
import { useReading } from "@/lib/useReading";
import styles from "./Changelog.module.css";
import { DEMOS, mediaOf, type Media } from "./media";

const SIGNS: Record<ChangeType, string> = {
  added: "+",
  fixed: "*",
  changed: "~",
  removed: "−",
};
const FILTERS = ["all", "added", "fixed", "changed", "removed"] as const;
const OPEN = 2;

type Filter = (typeof FILTERS)[number];

function select(versions: Version[], filter: Filter, query: string): Version[] {
  if (filter === "all" && !query) return versions;
  return versions
    .map((version) => {
      const groups = version.groups
        .map(({ title, items }) => {
          const whole = title?.toLowerCase().includes(query);
          return {
            title,
            items: items.filter(
              ({ type, text }) =>
                (filter === "all" || type === filter) &&
                (whole || text.toLowerCase().includes(query))
            ),
          };
        })
        .filter(({ items }) => items.length);
      const count = groups.reduce((sum, { items }) => sum + items.length, 0);
      return { ...version, groups, count };
    })
    .filter(({ count }) => count);
}

export type Sources = Record<string, { href: string; own: boolean }>;

type Props = {
  product: ProductKey;
  versions: Version[];
  sources: Sources;
  issues?: { version: string; items: string[] };
};

function Source({ source }: { source?: Sources[string] }) {
  const text = useT("changelogs");
  const href = useHref();
  if (!source) return null;
  return (
    <p className={styles.source}>
      {source.own ? (
        <Link href={href(source.href)}>{text.download}</Link>
      ) : (
        <a href={source.href}>{text.github}</a>
      )}
    </p>
  );
}

function Entry({ text }: { text: string }) {
  const href = useHref();
  return mentions(text).map((part, index) =>
    part.module ? (
      <Link
        key={index}
        className={styles.module}
        href={href(`/modules/#${moduleId(part.module)}`)}
        prefetch={false}
      >
        {part.text}
      </Link>
    ) : (
      part.text
    )
  );
}

function Shown({ media, label }: { media: Media; label: string }) {
  const { nav } = useT("common");
  const { locale } = useLocale();
  const href = useHref();
  const { file, clip, width, height, play } = media;
  return (
    <div className={styles.media} lang={htmlLang(locale)}>
      {clip ? (
        <LoopVideo
          src={`${file}.mp4`}
          poster={`${file}.webp`}
          width={width}
          height={height}
          label={label}
        />
      ) : (
        <img src={asset(`${file}.webp`)} width={width} height={height} loading="lazy" alt="" />
      )}
      {play ? (
        <Link className="btn" href={href(play)}>
          {nav.tryIt}
        </Link>
      ) : null}
    </div>
  );
}

export function Changelog({ product, versions, sources, issues }: Props) {
  const { name: owner, bug, releases } = PRODUCTS[product];
  const own = product !== "fdp";
  const href = useHref();
  const text = useT("changelogs");
  const { locale } = useLocale();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const query = useDeferredValue(search).trim().toLowerCase();
  const filtered = filter !== "all" || query !== "";
  const shown = useMemo(() => select(versions, filter, query), [versions, filter, query]);
  const media = useMemo(() => mediaOf(product), [product]);
  const demo = DEMOS[product];
  const total = versions.reduce((sum, { count }) => sum + count, 0);
  const filters = FILTERS.filter(
    (name) =>
      name === "all" ||
      versions.some(({ groups }) => groups.some(({ items }) => items.some(({ type }) => type === name)))
  );
  const found = shown.reduce((sum, { count }) => sum + count, 0);
  const [reading, rail] = useReading(shown.map(({ name }) => anchor(name)), filtered);

  useEffect(() => {
    const open = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      const version = target?.closest("details");
      if (!target || !version || version.open) return;
      version.open = true;
      target.scrollIntoView();
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const intro = (
    <>
      <h1 className="title">
        {own ? <span className={styles.owner}>{owner}</span> : null} {text.title}
      </h1>
      <p className="lead">
        {own
          ? fill(text.leadOf, { name: owner })
          : fill(text.lead, { changes: number(total, locale), versions: versions.length })}{" "}
        {locale === "en" ? null : text.original}
      </p>
      <nav className={styles.products} aria-label={text.products}>
        {PRODUCT_LIST.map(({ key, name, icon, changelog }) => (
          <Link key={key} href={href(changelog)} aria-current={key === product ? "page" : undefined}>
            <img src={asset(icon)} width={24} height={24} alt="" />
            {name}
          </Link>
        ))}
      </nav>
    </>
  );

  return (
    <>
      {demo ? (
        <section className={styles.top}>
          <div className={`wrap ${styles.hero}`}>
            <div>{intro}</div>
            <LoopVideo {...demo} className={styles.demo} label={fill(text.demo, { name: owner })} />
          </div>
        </section>
      ) : (
        <Scene name="sunset">{intro}</Scene>
      )}
      <div>
        {versions.length > 1 || filters.length > 2 ? (
          <div className={styles.bar}>
            <div className="wrap">
              <SearchField label={text.search} value={search} onChange={setSearch} />
              <div className={styles.filters} role="group" aria-label={text.filter}>
                {filters.map((name) => (
                  <button
                    key={name}
                    type="button"
                    data-type={name}
                    aria-pressed={filter === name}
                    onClick={() => setFilter(name)}
                  >
                    {name === "all" ? null : <i aria-hidden="true">{SIGNS[name]}</i>}
                    {text.types[name]}
                  </button>
                ))}
              </div>
              <p role="status" className={styles.found}>
                {filtered ? fill(text.found, { count: number(found, locale) }) : ""}
              </p>
            </div>
          </div>
        ) : null}
        <div className={`wrap ${styles.layout}`}>
          <nav ref={rail} className={styles.rail} aria-label={text.versions}>
            {shown.map(({ name }) => (
              <a
                key={name}
                href={`#${anchor(name)}`}
                aria-current={anchor(name) === reading ? "true" : undefined}
              >
                {name}
              </a>
            ))}
            {issues ? <a href="#issues">{text.issues.title}</a> : null}
            <a href={releases}>{text.releases}</a>
          </nav>
          <div className={styles.versions}>
            {shown.length ? null : (
              <p className={styles.none}>{fill(text.none, { query: search })}</p>
            )}
            {shown.map(({ name, note, count, groups }) => (
              <details
                key={`${name}-${filtered}`}
                id={anchor(name)}
                open={filtered || versions.findIndex((version) => version.name === name) < OPEN}
              >
                <summary>
                  <h2>{name}</h2>
                  <span translate="no">{note}</span>
                  <span>{fill(text.count, { count: number(count, locale) })}</span>
                </summary>
                <Source source={sources[anchor(name)]} />
                {groups.map(({ title, items }, index) => {
                  const id = title ? anchor(name, title) : undefined;
                  const shownWith = id && !filtered ? media.get(id) : undefined;
                  return (
                    <div
                      key={index}
                      id={id}
                      className={styles.group}
                      data-media={shownWith ? "" : undefined}
                      lang="en"
                    >
                      <div>
                        {title ? <h3>{title}</h3> : null}
                        <ul role="list">
                          {items.map((item, position) => (
                            <li key={position} data-type={item.type}>
                              <i aria-hidden="true">{SIGNS[item.type]}</i>
                              <span>
                                <span className="sr">{text.types[item.type]}: </span>
                                {own ? item.text : <Entry text={item.text} />}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {shownWith && title ? <Shown media={shownWith} label={title} /> : null}
                    </div>
                  );
                })}
              </details>
            ))}
            {issues ? (
              <section id="issues" className={styles.issues}>
                <h2>{text.issues.title}</h2>
                <p>
                  {fill(text.issues.text, { version: issues.version })}{" "}
                  <a href={bug}>{text.issues.report}</a>
                </p>
                <ul lang="en">
                  {issues.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      </div>
      <Support product={product} />
    </>
  );
}
