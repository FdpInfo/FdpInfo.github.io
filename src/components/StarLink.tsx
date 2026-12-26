"use client";

import { useLocale, useT } from "@/lib/i18n/client";
import { number } from "@/lib/i18n/format";
import { PRODUCTS, type ProductKey } from "@/lib/products";
import { GitHubIcon, StarIcon } from "./icons";
import styles from "./StarLink.module.css";

type Props = { product: ProductKey; stars?: number; onClick?: () => void };

export function StarLink({ product, stars, onClick }: Props) {
  const { support } = useT("common");
  const { locale } = useLocale();
  return (
    <a
      className={`btn ${styles.star}`}
      href={PRODUCTS[product].repo}
      target="_blank"
      rel="noopener"
      onClick={onClick}
    >
      <GitHubIcon size={26} />
      {support.star}
      {stars ? (
        <span>
          <StarIcon size={20} />
          {number(stars, locale)}
        </span>
      ) : (
        <StarIcon size={20} />
      )}
    </a>
  );
}
