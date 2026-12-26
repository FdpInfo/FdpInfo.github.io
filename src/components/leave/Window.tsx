import type { CSSProperties, ReactNode } from "react";
import { asset } from "@/lib/asset";
import { PRODUCTS, type ProductKey } from "@/lib/products";
import styles from "./Leave.module.css";
import { Portal } from "./Portal";

type Props = {
  product: ProductKey;
  corner: boolean;
  part?: number;
  pull?: number;
  children: ReactNode;
};

export function Window({ product, corner, part = 0, pull = 0, children }: Props) {
  return (
    <div
      className={styles.trip}
      style={{ "--part": part, "--pull": pull } as CSSProperties}
      data-leave=""
    >
      {corner ? null : (
        <div className={styles.sky} aria-hidden="true">
          <Portal />
        </div>
      )}
      <div className={corner ? styles.corner : styles.window}>
        <div className={styles.portal} aria-hidden="true">
          <Portal framed />
          <img src={asset(PRODUCTS[product].icon)} width={64} height={64} alt="" />
        </div>
        {children}
      </div>
    </div>
  );
}
