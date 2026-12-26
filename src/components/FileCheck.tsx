"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { calm } from "@/gui/store";
import { anchor } from "@/lib/anchors";
import { asset } from "@/lib/asset";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { date, fill, megabytes } from "@/lib/i18n/format";
import { findFile, hashFile, type KnownFile } from "@/lib/known";
import { PRODUCTS } from "@/lib/products";
import styles from "./FileCheck.module.css";
import { PixelIcon } from "./PixelIcon";

const BIGGEST = 400_000_000;
const SHOW_MS = 900;

type State =
  | { step: "idle" }
  | { step: "reading"; name: string; part: number }
  | { step: "known"; name: string; hash: string; file: KnownFile }
  | { step: "unknown"; name: string; hash: string; count: number }
  | { step: "offline"; name: string; hash: string }
  | { step: "big" | "broken"; name: string };

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

export function FileCheck({ children }: { children?: ReactNode }) {
  const text = useT("check");
  const { build: common } = useT("common");
  const href = useHref();
  const { locale } = useLocale();
  const [state, setState] = useState<State>({ step: "idle" });
  const [over, setOver] = useState(false);
  const bench = useRef<HTMLDivElement>(null);
  const turn = useRef(0);

  const check = useCallback(async (file: File) => {
    const mine = ++turn.current;
    const { name } = file;
    const show = (next: State) => turn.current === mine && setState(next);
    if (file.size > BIGGEST) return show({ step: "big", name });
    show({ step: "reading", name, part: 0 });
    try {
      const [hash] = await Promise.all([
        hashFile(file, (part) => show({ step: "reading", name, part })),
        wait(calm() ? 0 : SHOW_MS),
      ]);
      const { file: match, count, complete } = await findFile(hash);
      if (match) show({ step: "known", name, hash, file: match });
      else if (complete) show({ step: "unknown", name, hash, count });
      else show({ step: "offline", name, hash });
    } catch {
      show({ step: "broken", name });
    }
  }, []);

  useEffect(() => {
    let timer = 0;
    const holds = (event: DragEvent) => event.dataTransfer?.types.includes("Files");
    const drag = (event: DragEvent) => {
      if (!holds(event)) return;
      event.preventDefault();
      event.dataTransfer!.dropEffect = "copy";
      setOver(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setOver(false), 220);
    };
    const drop = (event: DragEvent) => {
      if (!holds(event)) return;
      event.preventDefault();
      setOver(false);
      const [file] = event.dataTransfer!.files;
      if (file) void check(file);
      bench.current?.scrollIntoView({ block: "center" });
    };
    window.addEventListener("dragover", drag);
    window.addEventListener("drop", drop);
    return () => {
      turn.current = -1;
      window.clearTimeout(timer);
      window.removeEventListener("dragover", drag);
      window.removeEventListener("drop", drop);
    };
  }, [check]);

  const { step } = state;
  const found = step === "known" ? state.file : null;
  const product = found ? PRODUCTS[found.product] : null;
  const label = found?.product === "fdp" ? found.version?.replace(/^b(?=\d)/, "B") : found?.version;
  const version = label && (found?.product !== "fdp" || /^B\d/.test(label)) ? label : null;
  const part = step === "reading" ? state.part : found ? 1 : 0;
  const values = {
    name: "name" in state ? state.name : "",
    count: step === "unknown" ? state.count : 0,
    size: megabytes(BIGGEST, locale),
    product: product?.name ?? "",
    version: label ?? "",
    date: found ? date(found.publishedAt, locale) : "",
  };
  const about = found ? (found.version ? text.release : text.build) : text[step as Exclude<typeof step, "known">];

  return (
    <section id="check" className="section raised">
      <div className={`wrap ${styles.check}`}>
        <div>
          <h2 className="title title--mid">{text.title}</h2>
          <p className="lead">{text.lead}</p>
          {children}
        </div>
        <div ref={bench} className={styles.bench} data-step={step} data-over={over || undefined}>
          <label className={styles.slot}>
            <span className="sr">{text.slot}</span>
            <input
              type="file"
              className="sr"
              onChange={({ target }) => {
                const file = target.files?.[0];
                if (file) void check(file);
                target.value = "";
              }}
            />
            <PixelIcon name="file" />
          </label>
          <span className={styles.arrow} style={{ "--part": part } as CSSProperties} aria-hidden="true" />
          <span className={styles.result} aria-hidden="true">
            {product ? <img src={asset(product.icon)} width={96} height={96} alt="" /> : null}
          </span>
          <div className={styles.tip} role="status">
            <p className={styles.name}>{fill(about.name, values)}</p>
            {step === "idle" ? (
              <p>
                <span className="if-mouse">{text.idle.text}</span>
                <span className="if-touch">{text.idle.touch}</span>
              </p>
            ) : (
              <p>{fill(about.text, values)}</p>
            )}
            {step === "unknown" && /\.jar$/i.test(state.name) ? <p>{text.zip}</p> : null}
            {"hash" in state ? (
              <p className={styles.hash} translate="no">
                {state.hash}
              </p>
            ) : null}
            {found && product ? (
              <p className={styles.links}>
                {version ? (
                  <Link href={href(`${product.changelog}#${anchor(version)}`)}>{fill(common.news, { version })}</Link>
                ) : null}
                <a href={found.url}>{text.open}</a>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
