"use client";

import Link from "next/link";
import { BuildInfo } from "@/components/BuildInfo";
import { CopyButton } from "@/components/CopyButton";
import { DownloadIcon } from "@/components/icons";
import { Panel } from "@/components/Panel";
import { RedirectToast } from "@/components/RedirectToast";
import { Scene } from "@/components/Scene";
import { FDP_BUILDS } from "@/lib/builds";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { fill, number } from "@/lib/i18n/format";
import {
  CLIENT_LUNAR_GUIDE,
  CLIENT_OFFICIAL,
  CLIENT_RELEASES,
  CLIENT_REPO,
  FORGE_189,
  JAVA_8,
  ZAVZ_ICON,
} from "@/lib/links";
import { useBuilds, type BuildState } from "@/lib/useBuilds";
import styles from "./Download.module.css";

const GUIDES = ["#forge", "#inject", "#install", "#install-forge", "#install-inject"];
const FILE = "FDPClient.zip";

function nameOf(state: BuildState): string | null {
  return state.status === "ready" ? state.build.name : null;
}

type Props = { downloads: number; modules: number; themes: number };

export function Download({ downloads, modules, themes }: Props) {
  const text = useT("download");
  const { locale } = useLocale();
  const href = useHref();
  const { forge, inject } = useBuilds(FDP_BUILDS);
  const soon = inject.status === "ready" && inject.build.channel === "unavailable";
  const injectHref =
    inject.status === "ready" ? inject.build.download : CLIENT_OFFICIAL;

  const forgeFile = nameOf(forge) ?? FILE;
  const commands = {
    windows: [forgeFile, nameOf(inject)]
      .filter(Boolean)
      .map((name) => `certutil -hashfile ${name} SHA256`),
    unix: [`shasum -a 256 ${forgeFile}`],
  };

  return (
    <>
      <Scene name="islands" className={styles.top}>
        <h1 className="title">{text.title}</h1>
        <p className="lead">{text.lead}</p>
      </Scene>
      <section className={styles.files}>
        <div className="wrap">
          <div className={styles.builds}>
            <Panel id="forge" title={text.forge.title} icon="/media/forge.webp">
              <p className={styles.text}>{text.forge.text}</p>
              <a className="btn" href={CLIENT_OFFICIAL}>
                <DownloadIcon size={24} />
                {text.forge.button}
              </a>
              <a className={styles.how} href="#install-forge">
                {text.steps}
              </a>
              <BuildInfo
                state={forge}
                copy={text.forge.copy}
                releases={CLIENT_RELEASES}
                official={CLIENT_OFFICIAL}
              />
            </Panel>
            <Panel id="inject" title={text.inject.title} icon={ZAVZ_ICON}>
              <p className={styles.text}>{text.inject.text}</p>
              {soon || !injectHref ? (
                <button type="button" className="btn" disabled>
                  {text.inject.soon}
                </button>
              ) : (
                <a className="btn" href={injectHref} rel="nofollow">
                  <DownloadIcon size={24} />
                  {text.inject.button}
                </a>
              )}
              <a className={styles.how} href="#install-inject">
                {text.steps}
              </a>
              <BuildInfo
                state={inject}
                copy={text.inject.copy}
                releases={CLIENT_RELEASES}
                official={CLIENT_OFFICIAL}
              />
            </Panel>
          </div>
          <p className={styles.count}>
            {fill(text.downloads, { count: number(downloads, locale) })}{" "}
            <a href={CLIENT_RELEASES}>{text.release}</a>
          </p>
        </div>
      </section>

      <section id="install" className="section">
        <div className="wrap">
          <h2 className="title">{text.install.title}</h2>
          <div className={styles.ways}>
            <div id="install-forge">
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
            <div id="install-inject">
              <h3 className="title--small">{text.install.inject}</h3>
              <ol className="steps">
                {text.install.injectSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className={styles.links}>
                <Link href={href("/zavz/")}>{text.install.zavz}</Link>
                <a href={CLIENT_LUNAR_GUIDE}>{text.install.guide}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="check" className="section raised">
        <div className={`wrap ${styles.check}`}>
          <div>
            <h2 className="title title--mid">{text.check.title}</h2>
            <p className="lead">{text.check.text}</p>
          </div>
          <dl>
            {(["windows", "unix"] as const).map((system) => (
              <div key={system}>
                <dt>{text.check[system]}</dt>
                {commands[system].map((command) => (
                  <dd key={command}>
                    <code translate="no">{command}</code>
                    <CopyButton text={command} label={text.check.copy} />
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="about" className="section">
        <div className={`wrap ${styles.about}`}>
          <h2 className="title title--mid">{text.about.title}</h2>
          <div>
            <p>{fill(text.about.text, { modules, themes })}</p>
            <p>{text.about.ban}</p>
            <p className={styles.links}>
              <Link href={href("/changelogs/")}>{text.about.changes}</Link>
              <a href={CLIENT_REPO}>{text.about.source}</a>
            </p>
          </div>
        </div>
      </section>

      <RedirectToast target={CLIENT_OFFICIAL} skip={GUIDES} />
    </>
  );
}
