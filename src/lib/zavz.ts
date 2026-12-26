import { useEffect, useState } from "react";
import { TIMEOUT_MS, deadline, type Build } from "./builds";
import { ZAVZ_LATEST, ZAVZ_RELEASES, ZAVZ_REPO } from "./links";

type Kind = "installer" | "portable";
type Asset = { name?: unknown; size?: unknown; digest?: unknown };
export type ZavzRelease = { version: string } & Record<Kind, Build<Kind>>;

const VERSION = /^v\d+\.\d+\.\d+$/;
const DATE = /^\d{4}-\d\d-\d\dT[\d:.]+Z$/;
const DIGEST = /^sha256:([a-f0-9]{64})$/;
const FILES: Record<Kind, RegExp> = {
  installer: /^ZAVZ_[\w.+-]{1,80}-setup\.exe$/,
  portable: /^ZAVZ\.exe$/,
};

function parse(data: unknown): ZavzRelease | null {
  const { tag_name: version, published_at: publishedAt, assets } = Object(data);
  if (!VERSION.test(version) || !DATE.test(publishedAt) || !Array.isArray(assets)) return null;

  const file = <Key extends Kind>(kind: Key): Build<Key> | null => {
    const asset: Asset | undefined = assets.find(({ name }: Asset) => FILES[kind].test(String(name)));
    const sha256 = String(asset?.digest).match(DIGEST)?.[1];
    if (!asset || !sha256) return null;
    const { name, size } = asset;
    return {
      kind,
      channel: "release",
      name: String(name),
      size: typeof size === "number" && size > 0 ? size : null,
      commit: null,
      sha256,
      hashScope: null,
      download: `${ZAVZ_REPO}/releases/download/${version}/${name}`,
      sourceUrl: `${ZAVZ_RELEASES}/tag/${version}`,
      workflowUrl: null,
      publishedAt,
    };
  };

  const installer = file("installer");
  const portable = file("portable");
  return installer && portable ? { version, installer, portable } : null;
}

const KNOWN = parse({
  tag_name: "v1.0.0",
  published_at: "2026-11-15T15:15:30Z",
  assets: [
    {
      name: "ZAVZ_1.0.0_x64-setup.exe",
      size: 4871012,
      digest: "sha256:634f3add7e6e2cc17d1834dccbb6293f1e92d847bb3d9de9c2c800161178a8de",
    },
    {
      name: "ZAVZ.exe",
      size: 7945728,
      digest: "sha256:2205077f4e6acfa7cc315376fcd54570ef2bf80cd1d03a39eaea63daa20c2a19",
    },
  ],
}) as ZavzRelease;

let latest: Promise<ZavzRelease> | null = null;

export function loadZavz(): Promise<ZavzRelease> {
  latest ??= fetch(ZAVZ_LATEST, { credentials: "omit", signal: deadline(TIMEOUT_MS) })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => parse(data) ?? KNOWN)
    .catch(() => KNOWN);
  return latest;
}

export function useZavz(): ZavzRelease {
  const [release, setRelease] = useState(KNOWN);
  useEffect(() => {
    let current = true;
    void loadZavz().then((found) => current && setRelease(found));
    return () => {
      current = false;
    };
  }, []);
  return release;
}
