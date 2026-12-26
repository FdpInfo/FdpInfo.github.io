"use client";

import Link from "next/link";
import { useRef } from "react";
import { Panel } from "@/components/Panel";
import { Sky } from "@/components/Sky";
import { asset } from "@/lib/asset";
import { useHref, useT } from "@/lib/i18n/client";
import { ZAVZ_ICON } from "@/lib/links";
import styles from "./Install.module.css";

export function Install() {
  const { install } = useT("home");
  const { targets } = useT("common");
  const href = useHref();
  const image = useRef<HTMLImageElement>(null);
  return (
    <section id="install" className={styles.install}>
      <div className={styles.view}>
        <img ref={image} src={asset("/media/scenes/chests.webp")} width={1600} height={684} alt="" loading="lazy" />
        <Sky media={image} />
        <div className="wrap">
          <h2 className="title">{install.title}</h2>
          <p className="lead">{install.lead}</p>
        </div>
      </div>
      <div className="wrap">
        <div className={styles.ways}>
          <Panel level="h3" title={install.forge.title} icon="/media/forge.webp">
            <p>{install.forge.text}</p>
            <ol className="steps">
              {install.forge.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className={styles.buttons}>
              <Link className="btn" href={href("/download/#forge")}>
                {install.forge.button}
              </Link>
            </div>
          </Panel>
          <Panel level="h3" title={install.inject.title} icon={ZAVZ_ICON}>
            <p>{install.inject.text}</p>
            <ol className="steps">
              {install.inject.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className={styles.buttons}>
              <Link className="btn" href={href("/download/#inject")}>
                {install.inject.button}
              </Link>
              <Link className="btn btn--plain" href={href("/zavz/#download")}>
                {install.inject.zavz}
              </Link>
            </div>
          </Panel>
        </div>
        <p className={styles.guide}>
          <Link className="link" href={href("/download/#install")}>
            {install.guide}
          </Link>
          <Link className="link" href={href("/download/#check")}>
            {targets.check}
          </Link>
        </p>
      </div>
    </section>
  );
}
