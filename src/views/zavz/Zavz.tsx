"use client";

import Link from "next/link";
import { BuildInfo } from "@/components/BuildInfo";
import { BuildPanel, Builds } from "@/components/Builds";
import { FileCheck } from "@/components/FileCheck";
import { AutoLeave, atDownload } from "@/components/leave/AutoLeave";
import { DownloadLink } from "@/components/leave/DownloadLink";
import { LoopVideo } from "@/components/LoopVideo";
import { Rich } from "@/components/Rich";
import { StarLink } from "@/components/StarLink";
import { Support } from "@/components/Support";
import { useOn } from "@/gui/store";
import { anchor } from "@/lib/anchors";
import { asset } from "@/lib/asset";
import { ZAVZ_BUILDS } from "@/lib/builds";
import { useHref, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import {
  DISCORD,
  ZAVZ_BUG,
  ZAVZ_ICON,
  ZAVZ_OFFICIAL,
  ZAVZ_RELEASES,
  ZAVZ_REPO,
} from "@/lib/links";
import { useBuilds } from "@/lib/useBuilds";
import { useZavz } from "@/lib/zavz";
import { Demo } from "./demo/Demo";
import styles from "./Zavz.module.css";

const SCREENS = ["projects", "clients", "watch", "settings"];

export function Zavz() {
  const text = useT("zavz");
  const href = useHref();
  const { build: common } = useT("common");
  const { version, installer, portable } = useZavz();
  const { beta } = useBuilds(ZAVZ_BUILDS);
  const noBeta = beta.status === "ready" && beta.build.channel !== "actions";
  const news = href(`/zavz/changelogs/#${anchor(version)}`);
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
              <DownloadLink product="zavz">{text.download}</DownloadLink>
              <a className="btn btn--plain" href="#install">
                {text.install.title}
              </a>
              <StarLink product="zavz" />
            </div>
            <p className={styles.works}>
              <span>{text.works}</span>
              <Link href={news}>{version}</Link>
              {noBeta ? null : (
                <DownloadLink product="zavz" kind="beta" look="text">
                  {text.beta.button}
                </DownloadLink>
              )}
            </p>
          </div>
          <LoopVideo
            className={styles.demo}
            src="/media/zavz/demo.mp4"
            poster="/media/zavz/demo.webp"
            width={1200}
            height={804}
            label={text.video}
          />
        </div>
      </section>

      <Demo />

      <section id="features" className="section section--joined">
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
          <div className={styles.files}>
            <Builds>
              {(["installer", "portable"] as const).map((kind) => (
                <BuildPanel
                  key={kind}
                  level="h3"
                  title={text[kind].title}
                  icon={ZAVZ_ICON}
                  text={text[kind].text}
                  action={
                    <DownloadLink product="zavz" kind={kind} look={kind === "portable" ? "plain" : "main"}>
                      {text[kind].button}
                    </DownloadLink>
                  }
                  links={<Link href={news}>{fill(common.news, { version })}</Link>}
                >
                  <BuildInfo
                    state={{ status: "ready", build: { installer, portable }[kind] }}
                    copy={text[kind].copy}
                    releases={ZAVZ_RELEASES}
                  />
                </BuildPanel>
              ))}
              {noBeta ? null : (
                <BuildPanel
                  level="h3"
                  title={text.beta.title}
                  icon={ZAVZ_ICON}
                  text={text.beta.text}
                  action={
                    <DownloadLink product="zavz" kind="beta" look="plain">
                      {text.beta.button}
                    </DownloadLink>
                  }
                  links={
                    <a href={`${ZAVZ_REPO}/compare/${version}...main`}>
                      {fill(text.beta.changes, { version })}
                    </a>
                  }
                >
                  <BuildInfo
                    state={beta}
                    copy={text.beta.copy}
                    releases={ZAVZ_RELEASES}
                    official={ZAVZ_OFFICIAL}
                  />
                </BuildPanel>
              )}
            </Builds>
          </div>
        </div>
      </section>

      <FileCheck />

      <Support product="zavz" />

      <section id="help" className="section raised">
        <div className={`wrap ${styles.help}`}>
          <h2 className="title title--mid">{text.help.title}</h2>
          <div>
            {text.help.items.map(({ question, answer }) => (
              <details key={question} className="fold">
                <summary>{question}</summary>
                <p>
                  <Rich text={answer} />
                </p>
              </details>
            ))}
            <p className={styles.links}>
              <a href={ZAVZ_BUG}>{text.help.bug}</a>
              <a href={DISCORD}>{text.help.community}</a>
              <a href={ZAVZ_REPO}>{text.help.source}</a>
              <a href={ZAVZ_OFFICIAL}>{text.help.official}</a>
            </p>
          </div>
        </div>
      </section>

      <AutoLeave product="zavz" on={atDownload} />
    </>
  );
}
