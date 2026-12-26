import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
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
  return (
    <section className={`${styles.scene} ${className ?? ""}`} data-top={name}>
      <img
        src={asset(`/media/scenes/${name}.webp`)}
        width={1600}
        height={684}
        alt=""
        fetchPriority="high"
      />
      <div className="wrap">{children}</div>
    </section>
  );
}
