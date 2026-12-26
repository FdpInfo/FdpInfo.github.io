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
type DirectFile = { kind: FileKind; name: string; size: number | null; url: string };
export type DirectFiles = { files: DirectFile[]; release?: string };

const asked = new Map<ProductKey, Promise<DirectFiles>>();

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

export async function releasedFiles(product: ProductKey): Promise<DirectFiles> {
  const all = await published().catch(() => []);
  const mine = all.filter((file) => file.product === product);
  const release = mine[0]?.version;
  const files = mine
    .filter(({ version }) => version === release)
    .map(({ name }) => ({
      kind: kindOf(product, name),
      name,
      size: null,
      url: `${PRODUCTS[product].repo}/releases/download/${encodeURIComponent(release)}/${name}`,
    }));
  return { files, release: product === "fdp" ? release?.replace(/^b(?=\d)/, "B") : release };
}

export function directFiles(product: ProductKey): Promise<DirectFiles> {
  const known = asked.get(product);
  if (known) return known;
  const found = newest(product)
    .catch(() => [])
    .then((files): DirectFiles | Promise<DirectFiles> =>
      files.length ? { files } : releasedFiles(product)
    );
  asked.set(product, found);
  void found.then(({ files, release }) => (files.length && !release) || asked.delete(product));
  return found;
}
