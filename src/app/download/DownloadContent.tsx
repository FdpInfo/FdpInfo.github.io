"use client";

import Link from "next/link";
import { asset } from "@/lib/asset";
import { SecondaryHeader } from "@/components/SecondaryHeader";
import { Footer } from "@/components/Footer";
import { RedirectToast } from "@/components/RedirectToast";
import { CountUp } from "@/components/CountUp";
import { ParticleField } from "@/components/effects/ParticleField";
import { BuildChecksum } from "@/components/BuildChecksum";
import { DownloadIcon, GitHubIcon } from "@/components/DownloadIcons";
import { FDP_BUILDS } from "@/lib/builds";
import {
  FDP_LUNAR_GUIDE,
  GITHUB_RELEASES,
  GITHUB_REPO,
  ZAVZ_OFFICIAL_SITE,
} from "@/lib/community-constants";
import { useI18n } from "@/lib/i18n";
import { DOWNLOAD_CSS } from "@/lib/download-css";
import { useBuilds } from "@/lib/useBuilds";
import { InjectCard } from "./InjectCard";

const INSTALL_GUIDE_HASHES = ["#inject", "#install-inject"];

type Props = {
  build: string;
  injectorVersion: string;
  injectorEnabled: boolean;
  downloads: number;
  official: string;
};

export function DownloadContent({
  build,
  injectorVersion,
  injectorEnabled,
  downloads,
  official,
}: Props) {
  const { t } = useI18n();
  const guide = t.homeInject;
  const builds = useBuilds(FDP_BUILDS);

  return (
    <>
      <div className="display-flex min-height-100vh flex-direction-column overflow-hidden">
        <SecondaryHeader />
        <style>{DOWNLOAD_CSS}</style>

        <section>
          <div className="zywl-relativo mx-auto largura-maxima-72rem padding-left-right-1rem media-padding-horizontal-1-5rem">
            <div className="absoluto inserir-0 z-index--10" aria-hidden="true">
              <ParticleField quantity={8} />
            </div>
            <div className="padding-bottom-4rem padding-top-8rem padding-inferior-8rem padding-superior-13rem">
              <div className="mx-auto largura-maxima-48rem text-align-center">
                <div className="margem-inferior-1-5rem" data-aos="fade-down">
                  <div className="exibir-inline-flex bg-linear-gradient gradient-from-purple gradient-to-light-purple background-clip-text padding-bottom-0-75rem font-weight-500 text-color-transparent ">
                    {t.downloadPage.eyebrow} {build}
                  </div>
                </div>
                <h1
                  className="heading-lg bg-linear-gradient gradient-from-gray gradient-to-gray gradient-to-gray-0-6 background-clip-text padding-bottom-1rem text-color-transparent "
                  data-aos="fade-down"
                >
                  {t.downloadPage.title}
                </h1>
                <p
                  className="margem-inferior-2rem font-size-1-125rem text-color-gray-200"
                  data-aos="fade-down"
                  data-aos-delay="200"
                >
                  {t.downloadPage.subtitle}
                </p>

                <div className="dl-card" data-aos="fade-up">
                  <div className="dl-head">
                    <img
                      className="dl-logo"
                      src={asset("/src/resources/png/fdp.png")}
                      width="52"
                      height="52"
                      alt="FDP Client"
                    />
                    <div>
                      <div className="dl-title">
                        {t.downloadPage.cardTitle} ({build})
                      </div>
                      <div className="dl-sub">
                        {t.downloadPage.cardSub}
                      </div>
                    </div>
                  </div>
                  <div className="dl-chips">
                    <span className="dl-chip">{t.downloadPage.chipBuild} {build}</span>
                    <span className="dl-chip">{t.downloadPage.chipInjector} {injectorVersion}</span>
                    <span className="dl-chip">{t.downloadPage.chipMinecraft}</span>
                    {injectorEnabled ? (
                      <span className="dl-chip ok">{t.downloadPage.chipOnline}</span>
                    ) : null}
                  </div>
                  <div className="dl-downloads">
                    <DownloadIcon />
                    <span>
                      <strong>
                        <CountUp value={downloads} suffix="+" />
                      </strong>{" "}
                      {t.downloadPage.downloads}
                    </span>
                  </div>
                  <div className="dl-actions">
                    <a
                      className="button-primary largura-100porcento bg-linear-gradient gradient-from-white gradient-to-white gradient-to-white-0-8 text-color-gray-900 transition-all transition-duration-150ms transition-ease-in-out hover-bg-white paredes dl-btn"
                      href={official}
                    >
                      <DownloadIcon />
                      {t.downloadPage.downloadBtn}
                    </a>
                    <a
                      className="button-primary largura-100porcento bg-color-rgb bg-opacity-0-25 text-color-gray-100 transition-all transition-duration-150ms transition-ease-in-out hover-bg-opacity-0-3 hover-text-white dl-btn"
                      href={GITHUB_RELEASES}
                    >
                      <GitHubIcon />
                      {t.downloadPage.githubBtn}
                    </a>
                  </div>
                  <BuildChecksum
                    state={builds.forge}
                    copyLabel={t.downloadPage.copyAriaForge}
                    official={official}
                    releases={GITHUB_RELEASES}
                  />
                </div>

                <InjectCard
                  build={build}
                  state={builds.inject}
                  official={official}
                />

                <p className="dl-note">
                  {t.downloadPage.sourceBefore}{" "}
                  <a
                    href={GITHUB_REPO}
                    style={{ color: "#c4b5fd", fontWeight: 600 }}
                  >
                    {t.downloadPage.sourceLink}
                  </a>
                  {t.downloadPage.sourceAfter}
                  <strong>{t.downloadPage.stop}</strong>
                  {t.downloadPage.sourceEnd}
                </p>

                <div className="dl-about" data-aos="fade-up">
                  <h2>{t.downloadPage.aboutTitle}</h2>
                  <p className="dl-about-body">
                    {t.downloadPage.aboutBody}{" "}
                    <Link href="/changelogs">
                      {t.downloadPage.aboutChangelog}
                    </Link>
                    .
                  </p>
                  <h2>{t.downloadPage.howTitle}</h2>
                  <h3>Forge</h3>
                  <ol className="dl-steps">
                    <li>{t.downloadPage.step1}</li>
                    <li>{t.downloadPage.step2}</li>
                    <li>{t.downloadPage.step3}</li>
                  </ol>
                  <section
                    id="install-inject"
                    className="dl-install-inject"
                    aria-labelledby="install-inject-title"
                    tabIndex={-1}
                  >
                    <h3 id="install-inject-title">{t.downloadPage.injectInstallTitle}</h3>
                    <ol className="dl-steps">
                      {guide.steps.map((step) => (
                        <li key={step.title}>{step.description}</li>
                      ))}
                    </ol>
                    <div className="dl-install-links">
                      <a href={ZAVZ_OFFICIAL_SITE}>{guide.downloadZavz}</a>
                      <a href="#inject">{guide.downloadInject}</a>
                      <a href={FDP_LUNAR_GUIDE}>{guide.buildGuide}</a>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>

      <RedirectToast target={official} skipHashes={INSTALL_GUIDE_HASHES} />
    </>
  );
}
