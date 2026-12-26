import { TIMEOUT_MS, deadline } from "./builds";
import { PRODUCTS, PRODUCT_LIST, type ProductKey } from "./products";

export type Released = {
  product: ProductKey;
  version: string;
  name: string;
  publishedAt: string;
  sha256: string;
};

type Release = {
  tag_name: string;
  published_at: string | null;
  assets: { name: string; digest?: string | null }[];
};

const FILE = /^[\w.+-]{1,200}\.(jar|zip|exe)$/;
const DIGEST = /^sha256:([a-f0-9]{64})$/;

async function releasedBy(product: ProductKey, token?: string): Promise<Released[]> {
  const repo = new URL(PRODUCTS[product].repo).pathname;
  const response = await fetch(`https://api.github.com/repos${repo}/releases?per_page=10`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: deadline(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  const releases: Release[] = await response.json();
  return releases.flatMap(({ tag_name, published_at, assets }) =>
    assets.flatMap(({ name, digest }) => {
      const sha256 = digest?.match(DIGEST)?.[1];
      return published_at && sha256 && FILE.test(name)
        ? [{ product, version: tag_name, name, publishedAt: published_at, sha256 }]
        : [];
    })
  );
}

export async function newestReleased(token?: string): Promise<{ files: Released[]; complete: boolean }> {
  const lists = await Promise.allSettled(PRODUCT_LIST.map(({ key }) => releasedBy(key, token)));
  return {
    files: lists.flatMap((list) => (list.status === "fulfilled" ? list.value : [])),
    complete: lists.every(({ status }) => status === "fulfilled"),
  };
}
