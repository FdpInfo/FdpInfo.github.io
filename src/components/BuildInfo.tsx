"use client";

import type { HashScope } from "@/lib/builds";
import { useLocale, useT } from "@/lib/i18n/client";
import { date, megabytes } from "@/lib/i18n/format";
import type { BuildState } from "@/lib/useBuilds";
import styles from "./Build.module.css";
import { CopyButton } from "./CopyButton";

const SCOPES = {
  "GitHub Actions ZIP": "scopeZip",
  "GitHub Actions JAR": "scopeJar",
  "release JAR": "scopeRelease",
} as const satisfies Record<HashScope, string>;

const HALF = 32;

type Props = {
  state: BuildState;
  copy: string;
  releases: string;
  official?: string;
};

export function BuildInfo({ state, copy, releases, official }: Props) {
  const { build: text } = useT("common");
  const { locale } = useLocale();

  if (state.status === "loading") {
    return (
      <p className={styles.message} aria-busy="true">
        {text.loading}
      </p>
    );
  }
  if (state.status === "error") {
    return (
      <p className={styles.message}>
        {text.failed}{" "}
        <a href={official ?? releases}>{official ? text.failedLink : text.noneLink}</a>
      </p>
    );
  }

  const { build } = state;
  if (build.channel === "unavailable") {
    return <p className={styles.message}>{text.pending}</p>;
  }
  const source = build.workflowUrl ?? build.sourceUrl;
  const facts = [
    build.size ? megabytes(build.size, locale) : null,
    build.publishedAt ? date(build.publishedAt, locale) : null,
  ].filter(Boolean);
  return (
    <div className={styles.info}>
      <p className={styles.facts}>
        {build.name ? (
          <a href={build.download ?? releases} rel="nofollow" translate="no">
            {build.name}
          </a>
        ) : null}
        {facts.map((fact) => (
          <span key={fact}>{fact}</span>
        ))}
        {build.commit && source ? (
          <span>
            {text.commit}{" "}
            <a href={source} translate="no">
              <code>{build.commit.slice(0, 7)}</code>
            </a>
          </span>
        ) : null}
      </p>
      {build.sha256 ? (
        <>
          <p className={styles.scope}>
            {text.checksum} {build.hashScope ? text[SCOPES[build.hashScope]] : null}
          </p>
          <p className={styles.hash}>
            <code translate="no">
              {build.sha256.slice(0, HALF)}
              <wbr />
              {build.sha256.slice(HALF)}
            </code>
            <CopyButton text={build.sha256} label={copy} />
          </p>
        </>
      ) : (
        <p className={styles.message}>
          {text.none} <a href={releases}>{text.noneLink}</a>
        </p>
      )}
    </div>
  );
}
