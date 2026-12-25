"use client";

import Link from "next/link";
import { DownloadIcon } from "@/components/DownloadIcons";
import { Footer } from "@/components/Footer";
import { LoopVideo } from "@/components/LoopVideo";
import { SecondaryHeader } from "@/components/SecondaryHeader";
import { ParticleField } from "@/components/effects/ParticleField";
import { asset } from "@/lib/asset";
import { JULIA_BUILDS } from "@/lib/builds";
import {
  FORGE_189,
  JAVA_8,
  JULIA_ACTIONS,
  JULIA_BUILDS_ENDPOINT,
  JULIA_GUIDE,
  JULIA_ISSUE_NEW,
  JULIA_OFFICIAL_SITE,
  JULIA_RELEASES,
  JULIA_REPO,
  ZAVZ_OFFICIAL_SITE,
  ZAVZ_REPO,
} from "@/lib/community-constants";
import { DOWNLOAD_CSS } from "@/lib/download-css";
import { useI18n } from "@/lib/i18n";
import { useBuilds, type BuildState } from "@/lib/useBuilds";
import { JuliaCard } from "./JuliaCard";
import styles from "./julia.module.css";

const ART = "/src/resources/png/julia";
const VIDEO = "/src/resources/video/julia";
const SECONDARY =
  "button-primary largura-100porcento bg-color-rgb bg-opacity-0-25 text-color-gray-100 transition-all transition-duration-150ms transition-ease-in-out hover-bg-opacity-0-3 hover-text-white dl-btn";
const FEATURE_MEDIA = [
  { clip: "skies" },
  { clip: "weapons" },
  { clip: "movement" },
  { image: "hud", width: 1280, height: 720 },
  { image: "menu", width: 1040, height: 585 },
];

function downloadFrom(state: BuildState, loading: string, failed: string) {
  if (state.status === "loading") return loading;
  if (state.status === "error") return failed;
  return state.build.download ?? failed;
}

function sameFile(a: BuildState, b: BuildState) {
  return (
    a.status === "ready" &&
    b.status === "ready" &&
    a.build.sha256 !== null &&
    a.build.sha256 === b.build.sha256
  );
}

function versionOf(state: BuildState) {
  if (state.status !== "ready") return null;
  return state.build.name?.match(/^julia-(.+)\.jar$/i)?.[1] ?? null;
}

function sizeOf(state: BuildState) {
  if (state.status !== "ready" || !state.build.size) return null;
  return `${Math.round(state.build.size / 1048576)} MB`;
}

export function JuliaContent() {
  const { t } = useI18n();
  const j = t.juliaPage;
  const { build, release } = useBuilds(JULIA_BUILDS);
  const releaseHref = downloadFrom(release, JULIA_RELEASES, JULIA_RELEASES);
  const buildHref = downloadFrom(
    build,
    `${JULIA_BUILDS_ENDPOINT}?kind=build`,
    JULIA_RELEASES
  );
  const fromActions =
    build.status === "loading" ||
    (build.status === "ready" && build.build.channel === "actions");

  return (
    <div className="display-flex min-height-100vh flex-direction-column overflow-hidden">
      <SecondaryHeader />
      <style>{DOWNLOAD_CSS}</style>

      <main className={styles.page}>
        <div className={styles.particles} aria-hidden="true">
          <ParticleField quantity={8} />
        </div>

        <section className={styles.hero}>
          <h1 className={styles.title}>
            <picture>
              <source
                media="(prefers-reduced-motion: reduce)"
                srcSet={asset(`${ART}/logo.webp`)}
              />
              <img
                className={styles.logo}
                src={asset(`${ART}/logo.gif`)}
                width="640"
                height="320"
                alt="Julia"
              />
            </picture>{" "}
            {j.title}
          </h1>
          <p className={styles.eyebrow}>{j.eyebrow}</p>
          <p className={styles.subtitle}>{j.subtitle}</p>
          <div className={styles.actions}>
            <a
              className={`button-primary ${styles.primary}`}
              href={releaseHref}
              rel="nofollow"
            >
              <DownloadIcon />
              {j.downloadBtn}
            </a>
            <a
              className={`button-primary ${styles.secondary}`}
              href="#install"
            >
              {t.downloadPage.howTitle}
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className={styles.works}>
            {[j.works, sizeOf(release)].filter(Boolean).join(" · ")}
          </p>
          <LoopVideo
            className={styles.demo}
            src={`${VIDEO}-demo.mp4`}
            poster={`${ART}/demo.webp`}
            width={960}
            height={540}
            label={j.demoLabel}
          />
        </section>

        <section
          id="download"
          className={styles.section}
          aria-labelledby="download-title"
        >
          <h2 id="download-title">{j.downloadsTitle}</h2>
          <div className={styles.downloads}>
            <JuliaCard
              title={j.releaseTitle}
              subtitle={j.releaseSub}
              chips={[
                "Minecraft 1.8.9",
                "Forge",
                "Lunar Client",
                versionOf(release),
                sizeOf(release),
              ]}
              href={releaseHref}
              label={j.downloadBtn}
              secondary={
                <a className={SECONDARY} href={JULIA_RELEASES}>
                  {t.downloadPage.githubBtn}
                </a>
              }
              state={release}
              copyLabel={j.copyAriaRelease}
            />
            <JuliaCard
              title={j.buildTitle}
              subtitle={j.buildSub}
              chips={[
                fromActions ? "GitHub Actions" : null,
                sameFile(build, release) ? j.chipSame : null,
                sizeOf(build),
              ]}
              href={buildHref}
              label={j.buildBtn}
              secondary={
                <a className={SECONDARY} href={JULIA_ACTIONS}>
                  {j.buildsBtn}
                </a>
              }
              state={build}
              copyLabel={j.copyAriaBuild}
            />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="features-title">
          <h2 id="features-title">{j.featuresTitle}</h2>
          <p className={styles.lead}>{j.featuresText}</p>
          <ul className={styles.features} role="list">
            {FEATURE_MEDIA.map(({ clip, image, width, height }, index) => {
              const { title, description } = j.features[index];
              return (
                <li key={clip ?? image}>
                  {clip ? (
                    <LoopVideo
                      className={styles.media}
                      src={`${VIDEO}-${clip}.mp4`}
                      poster={`${ART}/${clip}.webp`}
                      width={480}
                      height={270}
                      label={title}
                      toggle={{ play: j.playClip, pause: j.pauseClip }}
                    />
                  ) : (
                    <img
                      className={styles.media}
                      src={asset(`${ART}/${image}.webp`)}
                      width={width}
                      height={height}
                      loading="lazy"
                      decoding="async"
                      alt=""
                    />
                  )}
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              );
            })}
          </ul>
          <p className={styles.lead}>{j.featuresMore}</p>
        </section>

        <section
          id="install"
          className={styles.section}
          aria-labelledby="install-title"
          tabIndex={-1}
        >
          <h2 id="install-title">{t.downloadPage.howTitle}</h2>
          <p className={styles.lead}>{j.installText}</p>
          <div className={styles.install}>
            <div className={styles.panel}>
              <h3>{j.forgeTitle}</h3>
              <ol className="dl-steps">
                {j.forgeSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <div className="dl-install-links">
                <a href={JAVA_8}>{j.javaLink}</a>
                <a href={FORGE_189}>{j.forgeLink}</a>
                <a href={releaseHref} rel="nofollow">
                  {j.downloadBtn}
                </a>
              </div>
            </div>
            <div className={styles.panel}>
              <h3>{j.zavzTitle}</h3>
              <ol className="dl-steps">
                {j.zavzSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <div className="dl-install-links">
                <a href={ZAVZ_OFFICIAL_SITE}>{t.homeInject.downloadZavz}</a>
                <a href={ZAVZ_REPO}>{t.homeInject.sourceCode}</a>
                <a href={releaseHref} rel="nofollow">
                  {j.downloadBtn}
                </a>
              </div>
            </div>
          </div>
          <p className={styles.lead}>
            {j.installNote} <a href={JULIA_GUIDE}>{j.fullGuide}</a>
          </p>
        </section>

        <section className={styles.section} aria-labelledby="help-title">
          <h2 id="help-title">{t.homeInject.troubleshootingTitle}</h2>
          <div className={styles.help}>
            {j.troubleshooting.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <div className={`dl-install-links ${styles.links}`}>
            <a href={JULIA_ISSUE_NEW}>{t.footer.reportBug}</a>
            <Link href="/community">{t.homeInject.supportLink}</Link>
            <a href={JULIA_REPO}>{t.downloadPage.githubBtn}</a>
            <a href={JULIA_OFFICIAL_SITE}>{j.officialLink}</a>
          </div>
          <p className={styles.legal}>{j.legal}</p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
