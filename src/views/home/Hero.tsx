"use client";

import Link from "next/link";
import { useState } from "react";
import { DownloadIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { StarLink } from "@/components/StarLink";
import { ClickGui, Explanation } from "@/gui/ClickGui";
import { ArrayList } from "@/gui/Hud";
import { displayName } from "@/gui/live";
import { ThemeSwitch } from "@/gui/ThemeSwitch";
import { MODULES } from "@/lib/client-data";
import { useHref, useT } from "@/lib/i18n/client";
import type { Descriptions } from "@/lib/i18n/descriptions";
import { useDescriptions } from "@/lib/i18n/useDescriptions";
import styles from "./Hero.module.css";
import { HERO_PANELS } from "./heroPanels";
import { Stage } from "./Stage";

export function Hero({ about: first, stars }: { about: Descriptions; stars: number }) {
  const { hero } = useT("home");
  const href = useHref();
  const about = useDescriptions(first);
  const [pointed, setPointed] = useState<string | null>(null);

  return (
    <section id="top" className={styles.hero} data-top="home">
      <Stage />
      <div className={`wrap ${styles.intro}`}>
        <h1 data-plain="">
          <span>FDP</span>
          <Logo large className={styles.logo} /> <span>Client</span>
        </h1>
        <p className={styles.lead}>{hero.lead}</p>
        <div className={`actions ${styles.actions}`}>
          <Link className="btn" href={href("/download/")}>
            <DownloadIcon size={24} />
            {hero.download}
          </Link>
          <StarLink product="fdp" stars={stars} />
          <ArrayList className={styles.hud} />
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
