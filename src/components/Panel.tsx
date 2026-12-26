import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
import styles from "./Panel.module.css";

export function Panel({
  id,
  title,
  icon,
  level: Heading = "h2",
  children,
}: {
  id?: string;
  title: string;
  icon?: string;
  level?: "h2" | "h3";
  children: ReactNode;
}) {
  return (
    <article id={id} className={styles.panel}>
      <Heading className={styles.head}>
        {title}
        {icon ? <img src={asset(icon)} width={64} height={64} alt="" /> : null}
      </Heading>
      <div className={styles.body}>{children}</div>
    </article>
  );
}
