import { asset } from "@/lib/asset";
import { LogoHat } from "./Hat";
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
        <LogoHat />
      </span>
    </span>
  );
}
