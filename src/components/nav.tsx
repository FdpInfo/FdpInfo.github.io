"use client";

import { asset } from "@/lib/asset";
import { useHref, useLocale, useT } from "@/lib/i18n/client";
import { PRODUCT_LIST, productAt } from "@/lib/products";
import { Tag } from "./Tag";

type Item = {
  key: string;
  href: string;
  label: string;
  icon?: string;
  fresh?: boolean;
  current?: boolean;
};

export function useNav() {
  const { nav } = useT("common");
  const { path } = useLocale();
  const href = useHref();
  const product = productAt(path);
  const items: Item[] = [
    ...product.tabs.map(({ key, path: page, hash = "" }) => ({
      key,
      href: `${href(page)}${hash}`,
      label: nav[key],
      current: !hash && path === page,
    })),
    ...PRODUCT_LIST.filter(({ key }) => key !== product.key).map(({ key, name, home, icon }) => ({
      key,
      href: href(home),
      label: name,
      icon,
      fresh: key !== "fdp",
    })),
    {
      key: "community",
      href: href(product.community),
      label: nav.community,
      current: path === product.community,
    },
  ];
  return { product, items };
}

export function NavLabel({ item }: { item: Item }) {
  const { nav } = useT("common");
  return (
    <>
      {item.icon ? <img src={asset(item.icon)} width={26} height={26} alt="" /> : null}
      {item.label}
      {item.fresh ? (
        <>
          {" "}
          <Tag>{nav.new}</Tag>
        </>
      ) : null}
    </>
  );
}
