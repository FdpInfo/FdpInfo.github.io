import { asset } from "@/lib/asset";
import styles from "./Logo.module.css";

export function Logo({ large, className }: { large?: boolean; className?: string }) {
  const rings = large ? "rings" : "rings-small";
  return (
    <span className={`${styles.logo} ${className ?? ""}`} aria-hidden="true">
      <img className={styles.rings} src={asset(`/media/logo/${rings}.webp`)} width={60} height={60} alt="" />
      <svg className={styles.orbit} viewBox="0 0 640 640">
        <path d="M37 304A283 283 0 0 1 218 56" />
        <path className={styles.dot} d="M218 56h.01" />
      </svg>
      <span className={styles.flower}>
        <img className="spinner" src={asset("/media/logo/petals.svg")} width={60} height={60} alt="" />
        <img src={asset("/media/logo/core.svg")} width={60} height={60} alt="" />
        <svg className="hat" viewBox="0 0 40 16">
          <path d="M20 0l20 14q-20 4-40 0z" fill="var(--c1)" />
          <path d="M20 0l20 14q-9 2-20 2z" fill="#000" opacity=".22" />
        </svg>
      </span>
    </span>
  );
}
