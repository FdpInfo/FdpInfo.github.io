"use client";

import Link from "next/link";
import { LoopVideo } from "@/components/LoopVideo";
import { Tag } from "@/components/Tag";
import { asset } from "@/lib/asset";
import { useHref, useT } from "@/lib/i18n/client";
import styles from "./Duo.module.css";

const TILES = [
  { key: "julia", name: "Julia", width: 960, height: 540 },
  { key: "zavz", name: "ZAVZ", width: 1200, height: 804 },
] as const;

export function Duo() {
  const home = useT("home");
  const { nav } = useT("common");
  const href = useHref();
  return (
    <section id="more" className={styles.duo}>
      {TILES.map(({ key, name, width, height }) => (
        <article key={key} id={key} className={styles[key]}>
          <LoopVideo
            className={styles.clip}
            src={`/media/${key}/demo.mp4`}
            poster={`/media/${key}/demo.webp`}
            width={width}
            height={height}
            label={home[key].label}
          />
          <div className={styles.body}>
            <p className={styles.name}>
              <img src={asset(`/media/${key}/icon.webp`)} width={48} height={48} alt="" />
              <span translate="no">{name}</span>
              <Tag>{nav.new}</Tag>
            </p>
            <h2 className="title title--mid">{home[key].title}</h2>
            <p>{home[key].lead}</p>
            <Link className="btn" href={href(`/${key}/`)}>
              {home[key].button}
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
