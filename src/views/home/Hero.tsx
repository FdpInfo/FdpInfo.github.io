"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { DownloadIcon, GitHubIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { Sky } from "@/components/Sky";
import { useClip } from "@/components/useClip";
import { ClickGui, Explanation } from "@/gui/ClickGui";
import { ArrayList } from "@/gui/Hud";
import { displayName } from "@/gui/live";
import { useOn } from "@/gui/store";
import { ThemeSwitch } from "@/gui/ThemeSwitch";
import { asset } from "@/lib/asset";
import { MODULES } from "@/lib/client-data";
import { useHref, useT } from "@/lib/i18n/client";
import type { Descriptions } from "@/lib/i18n/descriptions";
import { useDescriptions } from "@/lib/i18n/useDescriptions";
import { CLIENT_REPO } from "@/lib/links";
import styles from "./Hero.module.css";
import { HERO_PANELS } from "./heroPanels";

const FIREFLIES = Array.from({ length: 16 }, (_, index) => ({
  "--x": `${(index * 37 + 11) % 97}%`,
  "--y": `${(index * 53 + 7) % 72}%`,
  "--t": `${5 + ((index * 7) % 6)}s`,
  "--d": `${-((index * 13) % 9)}s`,
}));

function Stage() {
  const sunset = useOn("Ambience");
  const fireflies = useOn("FireFlies");
  const name = sunset ? "sky-sunset" : "sky";
  const ref = useRef<HTMLVideoElement>(null);
  const { events } = useClip(ref, name);
  return (
    <div className={styles.stage} aria-hidden="true" data-plain="">
      <video
        key={name}
        ref={ref}
        src={asset(`/media/${name}.mp4`)}
        poster={asset(`/media/${name}.webp`)}
        width={1600}
        height={728}
        preload="none"
        muted
        loop
        playsInline
        tabIndex={-1}
        {...events}
      />
      {sunset ? null : <Sky media={ref} />}
      {fireflies
        ? FIREFLIES.map((style, index) => (
            <i key={index} className={styles.firefly} style={style as CSSProperties} />
          ))
        : null}
    </div>
  );
}

export function Hero({ about: first }: { about: Descriptions }) {
  const { hero } = useT("home");
  const href = useHref();
  const about = useDescriptions(first);
  const [pointed, setPointed] = useState<string | null>(null);

  return (
    <section id="top" className={styles.hero} data-top="home">
      <Stage />
      <ArrayList className={styles.hud} />
      <div className={`wrap ${styles.intro}`}>
        <h1 data-plain="">
          <span>FDP</span>
          <Logo large className={styles.logo} /> <span>Client</span>
        </h1>
        <p className={styles.lead}>{hero.lead}</p>
        <div className="actions">
          <Link className="btn" href={href("/download/")}>
            <DownloadIcon size={24} />
            {hero.download}
          </Link>
          <a className="btn btn--plain" href={CLIENT_REPO}>
            <GitHubIcon size={24} />
            {hero.source}
          </a>
        </div>
      </div>
      <div className={`wrap ${styles.menu}`}>
        <div className={styles.line}>
          <p className={styles.about}>
            {pointed ? (
              <>
                <strong>{displayName(pointed)}</strong>{" "}
                <Explanation name={pointed} about={about} total={MODULES.length} />
              </>
            ) : (
              hero.gui
            )}
          </p>
          <ThemeSwitch name className={styles.colors} />
        </div>
        <ClickGui
          className={styles.gui}
          panels={HERO_PANELS}
          about={about}
          total={MODULES.length}
          onPoint={setPointed}
        />
      </div>
    </section>
  );
}
