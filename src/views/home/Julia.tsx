"use client";

import Link from "next/link";
import { LoopVideo } from "@/components/LoopVideo";
import { useHref, useT } from "@/lib/i18n/client";
import styles from "./Julia.module.css";

export function Julia() {
  const { julia } = useT("home");
  const href = useHref();
  return (
    <section id="julia" className={`section raised ${styles.julia}`}>
      <div className={`wrap ${styles.layout}`}>
        <div>
          <h2 className="title title--mid">{julia.title}</h2>
          <p className="lead">{julia.lead}</p>
          <div className="actions">
            <Link className="btn btn--plain" href={href("/julia/")}>
              {julia.button}
            </Link>
          </div>
        </div>
        <LoopVideo
          className={styles.clip}
          src="/media/julia/demo.mp4"
          poster="/media/julia/demo.webp"
          width={960}
          height={540}
          label={julia.label}
        />
      </div>
    </section>
  );
}
