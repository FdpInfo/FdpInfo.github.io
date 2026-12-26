"use client";

import { useRef, type ReactNode } from "react";
import { asset } from "@/lib/asset";
import { Fireflies } from "./Fireflies";
import { Sky } from "./Sky";
import styles from "./Scene.module.css";

export type SceneName = "champion" | "chest" | "fight" | "islands" | "sunset" | "void";

export function Scene({
  name,
  className,
  children,
}: {
  name: SceneName;
  className?: string;
  children: ReactNode;
}) {
  const image = useRef<HTMLImageElement>(null);
  return (
    <section className={`${styles.scene} ${className ?? ""}`} data-top={name}>
      <img
        ref={image}
        src={asset(`/media/scenes/${name}.webp`)}
        width={1600}
        height={684}
        alt=""
        fetchPriority="high"
        data-plain=""
      />
      <Sky media={image} />
      <span className={styles.air}>
        <Fireflies />
      </span>
      <div className="wrap">{children}</div>
    </section>
  );
}
