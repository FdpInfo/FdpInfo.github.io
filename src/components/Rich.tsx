"use client";

import Link from "next/link";
import { useHref } from "@/lib/i18n/client";
import { DISCORD } from "@/lib/links";
import { PRODUCTS } from "@/lib/products";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/;
const PLACES: Record<string, string> = {
  discord: DISCORD,
  fdp: PRODUCTS.fdp.repo,
  zavz: PRODUCTS.zavz.repo,
  zavzBug: PRODUCTS.zavz.bug,
};

export function Rich({ text }: { text: string }) {
  const href = useHref();
  const parts = text.split(new RegExp(LINK, "g"));
  return parts.map((part, index) => {
    if (index % 3 === 0) return part;
    if (index % 3 === 2) return null;
    const target = parts[index + 1];
    return target.startsWith("/") ? (
      <Link key={index} href={href(target)}>
        {part}
      </Link>
    ) : (
      <a key={index} href={PLACES[target]}>
        {part}
      </a>
    );
  });
}
