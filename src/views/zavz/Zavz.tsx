"use client";

import Link from "next/link";
import { BuildInfo } from "@/components/BuildInfo";
import { FileCheck } from "@/components/FileCheck";
import { DownloadIcon } from "@/components/icons";
import { LoopVideo } from "@/components/LoopVideo";
import { StarLink } from "@/components/StarLink";
import { Support } from "@/components/Support";
import { useOn } from "@/gui/store";
import { asset } from "@/lib/asset";
import { useHref, useT } from "@/lib/i18n/client";
import {
  ZAVZ_ISSUE_NEW,
  ZAVZ_OFFICIAL,
  ZAVZ_RELEASES,
  ZAVZ_REPO,
} from "@/lib/links";
import { useZavz } from "@/lib/zavz";
import styles from "./Zavz.module.css";

const SCREENS = ["projects", "clients", "watch", "settings"];

export function Zavz() {
  const text = useT("zavz");
  const href = useHref();
  const { version, installer, portable } = useZavz();
  const animations = useOn("Animations");
  const moving = !useOn("Freeze") && animations;

  return (
    <>
      <section className={styles.top}>
        <div className={`wrap ${styles.hero}`}>
          <div>
            <h1>
              <span className={styles.name}>
                <img
                  src={asset(moving ? "/media/zavz/logo.svg" : "/media/zavz/icon.webp")}
                  width={206}
                  height={164}
                  alt=""
                />
                ZAVZ
              </span>
              <span className="title--mid">{text.title}</span>
            </h1>
            <p className="lead">{text.lead}</p>
            <div className="actions">
              <a className="btn" href={installer.download ?? ZAVZ_RELEASES} rel="nofollow">
                <DownloadIcon size={24} />
                {text.download}
              </a>
              <a className="btn btn--plain" href="#install">
                {text.install.title}
              </a>
              <StarLink product="zavz" />
            </div>
            <p className={styles.works}>
              {text.works} · <span translate="no">{version}</span>
            </p>
          </div>
          <LoopVideo
            className={styles.demo}
            src="/media/zavz/demo.mp4"
            poster="/media/zavz/demo.webp"
            width={1200}
            height={804}
            label={text.demo}
          />
        </div>
      </section>

      <section id="features" className="section">
        <div className="wrap">
          <h2 className="title">{text.featuresTitle}</h2>
          <ul className={styles.features} role="list">
            {SCREENS.map((name, index) => (
              <li key={name}>
                <img
                  src={asset(`/media/zavz/${name}.webp`)}
                  width={1088}
                  height={960}
                  loading="lazy"
                  alt=""
                />
                <div>
                  <h3 className="title--small">{text.features[index].title}</h3>
                  <p>{text.features[index].text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="download" className="section raised">
        <div className="wrap">
          <h2 className="title">{text.downloads}</h2>
          <div className={styles.builds}>
            {(["installer", "portable"] as const).map((kind) => {
              const build = { installer, portable }[kind];
              return (
                <article key={kind}>
                  <h3 className="title--small">{text[kind].title}</h3>
                  <p>{text[kind].text}</p>
                  <div className="actions">
                    <a
                      className={kind === "installer" ? "btn" : "btn btn--plain"}
                      href={build.download ?? ZAVZ_RELEASES}
                      rel="nofollow"
                    >
                      <DownloadIcon size={24} />
                      {text[kind].button}
                    </a>
                    <a className="link" href={build.sourceUrl ?? ZAVZ_RELEASES}>
                      {text.release}
                    </a>
                  </div>
                  <BuildInfo
                    state={{ status: "ready", build }}
                    copy={text[kind].copy}
                    releases={ZAVZ_RELEASES}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FileCheck />

      <section id="install" className="section">
        <div className="wrap">
          <h2 className="title">{text.install.title}</h2>
          <div className={styles.ways}>
            <div>
              <h3 className="title--small">{text.install.fdp}</h3>
              <ol className="steps">
                {text.install.fdpSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className={styles.links}>
                <Link href={`${href("/download/")}#inject`}>{text.install.getFdp}</Link>
              </p>
            </div>
            <div>
              <h3 className="title--small">{text.install.julia}</h3>
              <ol className="steps">
                {text.install.juliaSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className={styles.links}>
                <Link href={`${href("/julia/")}#download`}>{text.install.getJulia}</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Support product="zavz" />

      <section id="help" className="section raised">
        <div className={`wrap ${styles.help}`}>
          <h2 className="title title--mid">{text.help.title}</h2>
          <div>
            {text.help.items.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
            <p className={styles.links}>
              <a href={ZAVZ_ISSUE_NEW}>{text.help.bug}</a>
              <Link href={href("/community/")}>{text.help.community}</Link>
              <a href={ZAVZ_REPO}>{text.help.source}</a>
              <a href={ZAVZ_OFFICIAL}>{text.help.official}</a>
            </p>
            <p className={styles.legal}>{text.legal}</p>
          </div>
        </div>
      </section>
    </>
  );
}
