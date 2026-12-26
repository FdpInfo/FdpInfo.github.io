import { FDP_BUILDS, JULIA_BUILDS, ZAVZ_BUILDS, loadBuilds, type Build } from "./builds";
import { published } from "./known";
import { PRODUCTS, type ProductKey } from "./products";
import { loadZavz } from "./zavz";

export type FileKind =
  | "forge"
  | "inject"
  | "release"
  | "build"
  | "installer"
  | "portable"
  | "beta";
export type DirectFile = { kind: FileKind; name: string; size: number | null; url: string };

const asked = new Map<ProductKey, Promise<DirectFile[]>>();

function ready(build: Build<FileKind> | null): DirectFile[] {
  if (!build?.name || !build.download) return [];
  if (build.channel !== "actions" && build.channel !== "release") return [];
  return [{ kind: build.kind, name: build.name, size: build.size, url: build.download }];
}

async function newest(product: ProductKey): Promise<DirectFile[]> {
  if (product === "fdp") {
    const { forge, inject } = await loadBuilds(FDP_BUILDS);
    return [forge, inject].flatMap(ready);
  }
  if (product === "julia") {
    const { release, build } = await loadBuilds(JULIA_BUILDS);
    const same = release?.sha256 && release.sha256 === build?.sha256;
    return [release, same ? null : build].flatMap(ready);
  }
  const [{ installer, portable }, beta] = await Promise.all([
    loadZavz(),
    loadBuilds(ZAVZ_BUILDS).then(
      (builds) => builds.beta,
      () => null
    ),
  ]);
  return [installer, portable, beta].flatMap(ready);
}

function kindOf(product: ProductKey, name: string): FileKind {
  if (product === "fdp") return /inject/i.test(name) ? "inject" : "forge";
  if (product === "zavz") return /setup/i.test(name) ? "installer" : "portable";
  return "release";
}

export async function releasedFiles(product: ProductKey): Promise<DirectFile[]> {
  const files = await published().catch(() => []);
  const mine = files.filter((file) => file.product === product);
  return mine
    .filter(({ version }) => version === mine[0].version)
    .map(({ name, version }) => ({
      kind: kindOf(product, name),
      name,
      size: null,
      url: `${PRODUCTS[product].repo}/releases/download/${encodeURIComponent(version)}/${name}`,
    }));
}

export function directFiles(product: ProductKey): Promise<DirectFile[]> {
  const known = asked.get(product);
  if (known) return known;
  const files = newest(product)
    .catch(() => [])
    .then((found) => (found.length ? found : releasedFiles(product)));
  asked.set(product, files);
  void files.then((found) => found.length || asked.delete(product));
  return files;
}
