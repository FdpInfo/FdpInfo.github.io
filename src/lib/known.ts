import { asset } from "./asset";
import {
  FDP_BUILDS,
  JULIA_BUILDS,
  TIMEOUT_MS,
  ZAVZ_BUILDS,
  deadline,
  loadBuilds,
  type Build,
} from "./builds";
import { PRODUCTS, type ProductKey } from "./products";
import { newestReleased, type Released } from "./released";

export type KnownFile = Omit<Released, "version"> & { version: string | null; url: string };
export type Search = { file: KnownFile | null; count: number; complete: boolean };

const pageOf = ({ product, version }: Released) =>
  `${PRODUCTS[product].repo}/releases/tag/${encodeURIComponent(version)}`;

export async function published(): Promise<Released[]> {
  const response = await fetch(asset("/files.json"), { signal: deadline(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`File list failed (${response.status})`);
  return response.json();
}

function built(product: ProductKey, builds: Record<string, Build | null>): KnownFile[] {
  return Object.values(builds).flatMap((build) => {
    if (build?.channel !== "actions") return [];
    const { name, sha256, publishedAt, workflowUrl, sourceUrl } = build;
    if (!name || !sha256 || !publishedAt) return [];
    const url = workflowUrl ?? sourceUrl ?? PRODUCTS[product].repo;
    return [{ product, version: null, name, sha256, publishedAt, url }];
  });
}

export async function findFile(hash: string): Promise<Search> {
  const same = ({ sha256 }: { sha256: string }) => sha256 === hash;
  const known = await published().catch(() => null);
  const release = known?.find(same);
  if (release) return { file: { ...release, url: pageOf(release) }, count: 0, complete: true };

  const [newest, client, julia, zavz] = await Promise.all([
    newestReleased(),
    loadBuilds(FDP_BUILDS).then((builds) => built("fdp", builds), () => null),
    loadBuilds(JULIA_BUILDS).then((builds) => built("julia", builds), () => null),
    loadBuilds(ZAVZ_BUILDS).then((builds) => built("zavz", builds), () => null),
  ]);
  const files = [
    ...newest.files.map((file) => ({ ...file, url: pageOf(file) })),
    ...(client ?? []),
    ...(julia ?? []),
    ...(zavz ?? []),
  ];
  return {
    file: files.find(same) ?? null,
    count: new Set([...(known ?? []), ...files].map(({ sha256 }) => sha256)).size,
    complete: Boolean(known && newest.complete && client && julia && zavz),
  };
}

export async function hashFile(file: File, onPart: (part: number) => void): Promise<string> {
  const bytes = new Uint8Array(file.size);
  const reader = file.stream().getReader();
  let read = 0;
  let told = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes.set(value, read);
    read += value.length;
    const part = read / file.size;
    if (part - told < 0.02) continue;
    told = part;
    onPart(part);
  }
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
