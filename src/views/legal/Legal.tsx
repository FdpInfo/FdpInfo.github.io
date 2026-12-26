"use client";

import Link from "next/link";
import { Rich } from "@/components/Rich";
import { useHref, useT } from "@/lib/i18n/client";
import type { LegalDocument } from "@/messages";
import styles from "./Legal.module.css";

const NAMES = ["privacy", "tos", "terms", "refund"] as const;

export type LegalName = (typeof NAMES)[number];

export function Legal({ name }: { name: LegalName }) {
  const document: LegalDocument = useT(name);
  const { footer, targets } = useT("common");
  const href = useHref();
  return (
    <div className={`wrap ${styles.legal}`}>
      <nav aria-label={footer.legal}>
        {NAMES.map((page) => (
          <Link key={page} href={href(`/${page}/`)} aria-current={page === name ? "page" : undefined}>
            {targets[page]}
          </Link>
        ))}
      </nav>
      <article>
        <h1 className="title title--mid">{document.title}</h1>
        {document.effective ? <p className={styles.date}>{document.effective}</p> : null}
        {document.sections.map(({ heading, body }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {body.map((paragraph) => (
              <p key={paragraph}>
                <Rich text={paragraph} />
              </p>
            ))}
          </section>
        ))}
        {document.updated ? <p className={styles.date}>{document.updated}</p> : null}
      </article>
    </div>
  );
}
