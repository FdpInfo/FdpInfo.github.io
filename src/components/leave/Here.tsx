"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { stopLeaving, type Leaving } from "@/gui/store";
import { directFiles, releasedFiles, type DirectFile, type FileKind } from "@/lib/direct";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { megabytes } from "@/lib/i18n/format";
import { PRODUCTS } from "@/lib/products";
import { DownloadIcon } from "../icons";
import styles from "./Leave.module.css";
import { Window } from "./Window";

const SLOW = 1200;

export function Here({ product, corner, kind }: Leaving) {
  const { leave: text, build: common, nav } = useT("common");
  const { locale } = useLocale();
  const href = useHref();
  const [files, setFiles] = useState<readonly DirectFile[] | null>(null);
  const [taken, setTaken] = useState<FileKind | null>(null);
  const head = useRef<HTMLParagraphElement>(null);
  const { home, official, releases } = PRODUCTS[product];

  useEffect(() => {
    let current = true;
    const show = (found: DirectFile[]) => current && setFiles(found);
    const timer = window.setTimeout(() => {
      void releasedFiles(product).then(
        (found) => current && found.length && setFiles((now) => now ?? found)
      );
    }, SLOW);
    void directFiles(product).then(show);
    return () => {
      current = false;
      window.clearTimeout(timer);
    };
  }, [product]);

  useEffect(() => head.current?.focus({ preventScroll: true }), []);

  const first = files?.some((file) => file.kind === kind) ? kind : files?.[0]?.kind;
  const steps = product === "fdp" ? `/download/#install-${taken}` : `${home}#install`;

  return (
    <Window product={product} corner={corner}>
      <div className={styles.text}>
        <p ref={head} className={styles.site} tabIndex={-1}>
          {text.here}
        </p>
        {taken ? (
          <p role="status">
            {text.started}{" "}
            <Link href={href(steps)} onClick={() => stopLeaving()}>
              {text.steps}
            </Link>
          </p>
        ) : (
          <p>{text.same}</p>
        )}
      </div>
      <div className={styles.files}>
        {files?.map(({ kind: each, name, size, url }) => (
          <a
            key={each}
            className={each === first ? "btn" : "btn btn--plain"}
            href={url}
            rel="nofollow"
            onClick={() => setTaken(each)}
          >
            <DownloadIcon size={24} />
            {text.files[each]}
            <small>
              {name.split(".").pop()}
              {size ? ` · ${megabytes(size, locale)}` : ""}
            </small>
          </a>
        ))}
        {files ? null : <p aria-busy="true">{common.loading}</p>}
        {files && !files.length ? (
          <p>
            {text.failed} <a href={releases}>GitHub</a>
          </p>
        ) : null}
      </div>
      <div className={styles.choice}>
        <a className="btn btn--plain" href={official}>
          {text.open}
        </a>
        <button type="button" className="btn btn--plain" onClick={() => stopLeaving()}>
          {nav.close}
        </button>
      </div>
    </Window>
  );
}
