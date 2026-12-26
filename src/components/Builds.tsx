import type { ReactNode } from "react";
import styles from "./Builds.module.css";
import { Panel } from "./Panel";

export function Builds({ children }: { children: ReactNode }) {
  return <div className={styles.builds}>{children}</div>;
}

type Props = {
  id?: string;
  title: string;
  icon?: string;
  level?: "h2" | "h3";
  text: ReactNode;
  action: ReactNode;
  links: ReactNode;
  children: ReactNode;
};

export function BuildPanel({ text, action, links, children, ...panel }: Props) {
  return (
    <Panel {...panel}>
      <p className={styles.text}>{text}</p>
      {action}
      <p className={styles.links}>{links}</p>
      {children}
    </Panel>
  );
}
