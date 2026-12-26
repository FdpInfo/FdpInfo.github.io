"use client";

import type { ReactNode } from "react";
import { leave } from "@/gui/store";
import { PRODUCTS, type ProductKey } from "@/lib/products";
import { DownloadIcon } from "../icons";

const LOOKS = { main: "btn", plain: "btn btn--plain", text: "link" };

type Props = { product: ProductKey; look?: keyof typeof LOOKS; children: ReactNode };

export function DownloadLink({ product, look = "main", children }: Props) {
  return (
    <a
      className={LOOKS[look]}
      href={PRODUCTS[product].official}
      data-leave=""
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        leave(product);
      }}
    >
      {look === "text" ? null : <DownloadIcon size={24} />}
      {children}
    </a>
  );
}
