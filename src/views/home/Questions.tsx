"use client";

import { Rich } from "@/components/Rich";
import { useT } from "@/lib/i18n/client";
import { DISCORD } from "@/lib/links";
import styles from "./Questions.module.css";

export function Questions() {
  const { questions } = useT("home");
  return (
    <section id="questions" className="section">
      <div className={`wrap ${styles.layout}`}>
        <div>
          <h2 className="title">{questions.title}</h2>
          <p className="lead">
            <a className="link" href={DISCORD}>
              {questions.more}
            </a>
          </p>
        </div>
        <div className={styles.list}>
          {questions.items.map(({ question, answer }, index) => (
            <details key={question} name="questions" open={index === 0}>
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
