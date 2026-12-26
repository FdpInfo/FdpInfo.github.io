"use client";

import { Scene } from "@/components/Scene";
import { useT } from "@/lib/i18n/client";
import { CLIENT_CONTRIBUTING, CLIENT_ISSUE_NEW, CLIENT_REPO, LUCAS } from "@/lib/links";
import styles from "./Donate.module.css";

const TARGETS = [CLIENT_REPO, CLIENT_ISSUE_NEW, CLIENT_CONTRIBUTING];

export function Donate() {
  const text = useT("donate");
  return (
    <>
      <Scene name="chest">
        <h1 className={`title ${styles.title}`}>{text.title}</h1>
        <p className="lead">{text.lead}</p>
      </Scene>
      <section className={`wrap ${styles.donate}`}>
        <ul role="list">
          {text.ways.map(({ title, text: about, button }, index) => (
            <li key={title}>
              <h2 className="title--mid">{title}</h2>
              <p>{about}</p>
              <a className={`btn ${index ? "btn--plain" : ""}`} href={TARGETS[index]}>
                {button}
              </a>
            </li>
          ))}
        </ul>
        <p>
          {text.contact} <a href={LUCAS}>{text.contactLink}</a>
        </p>
      </section>
    </>
  );
}
