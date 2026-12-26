"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Scene } from "@/components/Scene";
import { SnakeGame } from "@/gui/SnakeGame";
import { openDialog } from "@/gui/store";
import { MODULES } from "@/lib/client-data";
import { BASE_PATH } from "@/lib/asset";
import { useHref, useT } from "@/lib/i18n/client";
import { barePath } from "@/lib/i18n/config";
import { fill } from "@/lib/i18n/format";
import { PRODUCTS, productAt } from "@/lib/products";
import styles from "./NotFound.module.css";

export function NotFound() {
  const text = useT("notFound");
  const href = useHref();
  const [product, setProduct] = useState(PRODUCTS.fdp);

  useEffect(() => {
    setProduct(productAt(barePath(window.location.pathname.slice(BASE_PATH.length))));
  }, []);

  return (
    <Scene name="void" className={styles.lost}>
      <div>
        <h1 className="title">{text.title}</h1>
        <p className="lead">{text.lead}</p>
        <div className="actions">
          <Link className="btn" href={href(product.home)}>
            {product.key === "fdp" ? text.home : fill(text.homeOf, { name: product.name })}
          </Link>
          <button type="button" className="btn btn--plain" onClick={() => openDialog("search")}>
            {text.search}
          </button>
        </div>
        <p className={styles.play}>{fill(text.play, { count: MODULES.length })}</p>
      </div>
      <SnakeGame />
    </Scene>
  );
}
