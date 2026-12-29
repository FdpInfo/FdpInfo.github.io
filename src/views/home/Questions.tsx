"use client";

import { Rich } from "@/components/Rich";
import { RemixIcon } from "@/components/RemixIcon";
import { useT } from "@/lib/i18n/client";
import { DISCORD } from "@/lib/links";
import styles from "./Questions.module.css";

export function Questions() {
  const { questions } = useT("home");
  return (
    <section id="questions" className="section">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <h2 className="title">{questions.title}</h2>
          <p className="lead">
            <span>{questions.more}</span>
            <a className={styles.discord} href={DISCORD} aria-label="Discord" target="_blank" rel="noopener noreferrer">
              <RemixIcon name="discord" />
            </a>
          </p>
        </div>
        <div>
          {questions.items.map(({ question, answer }, index) => (
            <details key={question} className="fold" name="questions" open={index === 0}>
              <summary>{question}</summary>
              <p>
                <Rich text={answer} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
