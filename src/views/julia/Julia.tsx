"use client";

import Link from "next/link";
import { BuildInfo } from "@/components/BuildInfo";
import { FileCheck } from "@/components/FileCheck";
import { DownloadIcon } from "@/components/icons";
import { LoopVideo } from "@/components/LoopVideo";
import { Rich } from "@/components/Rich";
import { StarLink } from "@/components/StarLink";
import { Support } from "@/components/Support";
import { useOn } from "@/gui/store";
import { anchor } from "@/lib/anchors";
import { asset } from "@/lib/asset";
import { JULIA_BUILDS } from "@/lib/builds";
import { useHref, useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import {
  DISCORD,
  FORGE_189,
  JAVA_8,
  JULIA_ACTIONS,
  JULIA_BUILDS_API,
  JULIA_GUIDE,
  JULIA_BUG,
  JULIA_OFFICIAL,
  JULIA_RELEASES,
  JULIA_REPO,
} from "@/lib/links";
import { releaseOf, useBuilds, type BuildState } from "@/lib/useBuilds";
import styles from "./Julia.module.css";

const MEDIA = [
  { name: "skies", clip: true, width: 480, height: 270 },
  { name: "weapons", clip: true, width: 480, height: 270 },
  { name: "movement", clip: true, width: 480, height: 270 },
  { name: "hud", clip: false, width: 1280, height: 720 },
  { name: "menu", clip: false, width: 1040, height: 585 },
];

function linkOf(state: BuildState, loading: string): string {
  if (state.status === "loading") return loading;
  return (state.status === "ready" && state.build.download) || JULIA_RELEASES;
}

function sameFile(a: BuildState, b: BuildState): boolean {
  return (
    a.status === "ready" &&
    b.status === "ready" &&
    a.build.sha256 !== null &&
    a.build.sha256 === b.build.sha256
  );
}

export function Julia() {
  const text = useT("julia");
  const { build: common } = useT("common");
  const animations = useOn("Animations");
  const moving = !useOn("Freeze") && animations;
  const href = useHref();
  const { build, release } = useBuilds(JULIA_BUILDS);
  const releaseHref = linkOf(release, JULIA_RELEASES);
  const version = releaseOf(release);
  const buildHref = linkOf(build, `${JULIA_BUILDS_API}?kind=build`);

  return (
    <>
      <section className={styles.top}>
        <div className={`wrap ${styles.hero}`}>
          <div>
            <h1>
              <img
                src={asset(`/media/julia/logo.${moving ? "gif" : "webp"}`)}
                width={640}
                height={320}
                alt="Julia"
              />
              <span className="title--mid">{text.title}</span>
            </h1>
            <p className="lead">{text.lead}</p>
            <div className="actions">
              <a className="btn" href={releaseHref} rel="nofollow">
                <DownloadIcon size={24} />
                {text.download}
              </a>
              <a className="btn btn--plain" href="#install">
                {text.install.title}
              </a>
              <StarLink product="julia" />
            </div>
            <p className={styles.works}>{text.works}</p>
          </div>
          <LoopVideo
            className={styles.demo}
            src="/media/julia/demo.mp4"
            poster="/media/julia/demo.webp"
            width={960}
            height={540}
            label={text.demo}
          />
        </div>
      </section>

      <section id="changes" className="section">
        <div className="wrap">
          <h2 className="title">{text.changeTitle}</h2>
          <p className="lead">{text.changeText}</p>
          <ul className={styles.features} role="list">
            {MEDIA.map(({ name, clip, width, height }, index) => {
              const { title, text: about } = text.features[index];
              return (
                <li key={name}>
                  {clip ? (
                    <LoopVideo
                      src={`/media/julia/${name}.mp4`}
                      poster={`/media/julia/${name}.webp`}
                      width={width}
                      height={height}
                      label={title}
                    />
                  ) : (
                    <img
                      src={asset(`/media/julia/${name}.webp`)}
                      width={width}
                      height={height}
                      loading="lazy"
                      alt=""
                    />
                  )}
                  <div>
                    <h3 className="title--small">{title}</h3>
                    <p>{about}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="lead">{text.changeMore}</p>
        </div>
      </section>

      <section id="download" className="section raised">
        <div className="wrap">
          <h2 className="title">{text.downloads}</h2>
          <div className={styles.builds}>
            <article>
              <h3 className="title--small">{text.release.title}</h3>
              <p>{text.release.text}</p>
              <div className="actions">
                <a className="btn" href={releaseHref} rel="nofollow">
                  <DownloadIcon size={24} />
                  {text.download}
                </a>
                {version ? (
                  <Link className="link" href={href(`/julia/changelogs/#${anchor(version)}`)}>
                    {fill(common.news, { version })}
                  </Link>
                ) : null}
                <a className="link" href={JULIA_RELEASES}>
                  {text.release.github}
                </a>
              </div>
              <BuildInfo state={release} copy={text.release.copy} releases={JULIA_RELEASES} />
            </article>
            <article>
              <h3 className="title--small">{text.build.title}</h3>
              <p>
                {text.build.text}{" "}
                {sameFile(build, release) ? <strong>{text.build.same}.</strong> : null}
              </p>
              <div className="actions">
                <a className="btn btn--plain" href={buildHref} rel="nofollow">
                  <DownloadIcon size={24} />
                  {text.build.button}
                </a>
                <a className="link" href={JULIA_ACTIONS}>
                  {text.build.all}
                </a>
              </div>
              <BuildInfo state={build} copy={text.build.copy} releases={JULIA_RELEASES} />
            </article>
          </div>
        </div>
      </section>

      <FileCheck />

      <section id="install" className="section">
        <div className="wrap">
          <h2 className="title">{text.install.title}</h2>
          <p className="lead">{text.install.text}</p>
          <div className={styles.ways}>
            <div>
              <h3 className="title--small">{text.install.forge}</h3>
              <ol className="steps">
                {text.install.forgeSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className={styles.links}>
                <a href={JAVA_8}>{text.install.java}</a>
                <a href={FORGE_189}>{text.install.forgeLink}</a>
              </p>
            </div>
            <div>
              <h3 className="title--small">{text.install.zavz}</h3>
              <ol className="steps">
                {text.install.zavzSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className={styles.links}>
                <Link href={href("/zavz/#download")}>{text.install.zavzLink}</Link>
                <a href={JULIA_GUIDE}>{text.install.guide}</a>
              </p>
            </div>
          </div>
          <p className="lead">{text.install.note}</p>
        </div>
      </section>

      <Support product="julia" />

      <section id="help" className="section raised">
        <div className={`wrap ${styles.help}`}>
          <h2 className="title title--mid">{text.help.title}</h2>
          <div>
            {text.help.items.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>
                  <Rich text={answer} />
                </p>
              </details>
            ))}
            <p className={styles.links}>
              <a href={JULIA_BUG}>{text.help.bug}</a>
              <a href={DISCORD}>{text.help.community}</a>
              <a href={JULIA_REPO}>{text.help.source}</a>
              <a href={JULIA_OFFICIAL}>{text.help.official}</a>
            </p>
            <p className={styles.legal}>{text.legal}</p>
          </div>
        </div>
      </section>
    </>
  );
}
