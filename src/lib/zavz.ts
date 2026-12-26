import { useEffect, useState } from "react";
import type { Build } from "./builds";
import { ZAVZ_API, ZAVZ_RELEASES, ZAVZ_REPO } from "./links";

type Kind = "installer" | "portable";
export type ZavzRelease = { version: string } & Record<Kind, Build<Kind>>;

const VERSION = /^v\d+\.\d+\.\d+$/;
const FILE_NAME = /^[\w.+-]{1,120}\.exe$/;
const SHA256 = /^[a-f0-9]{64}$/;
const DATE = /^\d{4}-\d\d-\d\dT[\d:.]+Z$/;
const TIMEOUT_MS = 12000;

function file(
  kind: Kind,
  version: string,
  publishedAt: string,
  raw: { name?: unknown; size?: unknown; sha256?: unknown }
): Build<Kind> | null {
  const { name, size, sha256 } = raw;
  if (typeof name !== "string" || !FILE_NAME.test(name)) return null;
  if (typeof sha256 !== "string" || !SHA256.test(sha256)) return null;
  return {
    kind,
    channel: "release",
    name,
    size: typeof size === "number" && size > 0 ? size : null,
    commit: null,
    sha256,
    hashScope: null,
    download: `${ZAVZ_REPO}/releases/download/${version}/${name}`,
    sourceUrl: `${ZAVZ_RELEASES}/tag/${version}`,
    workflowUrl: null,
    publishedAt,
  };
}

function parse(data: unknown): ZavzRelease | null {
  const release = (data as { releases?: Record<string, unknown>[] } | null)?.releases?.[0];
  if (!release) return null;
  const version = release.version ?? release.tag;
  const { publishedAt } = release;
  if (typeof version !== "string" || typeof publishedAt !== "string") return null;
  const tag = version.startsWith("v") ? version : `v${version}`;
  if (!VERSION.test(tag) || !DATE.test(publishedAt)) return null;
  const installer = file("installer", tag, publishedAt, Object(release.installer));
  const portable = file("portable", tag, publishedAt, Object(release.portable));
  return installer && portable ? { version: tag, installer, portable } : null;
}

const KNOWN = parse({
  releases: [
    {
      version: "v1.0.0",
      publishedAt: "2026-11-15T15:15:30Z",
      installer: {
        name: "ZAVZ_1.0.0_x64-setup.exe",
        size: 4871012,
        sha256: "634f3add7e6e2cc17d1834dccbb6293f1e92d847bb3d9de9c2c800161178a8de",
      },
      portable: {
        name: "ZAVZ.exe",
        size: 7945728,
        sha256: "2205077f4e6acfa7cc315376fcd54570ef2bf80cd1d03a39eaea63daa20c2a19",
      },
    },
  ],
}) as ZavzRelease;

export function useZavz(): ZavzRelease {
  const [release, setRelease] = useState(KNOWN);
  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
    fetch(ZAVZ_API, { mode: "cors", credentials: "omit", signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const latest = parse(data);
        if (latest) setRelease(latest);
      })
      .catch(() => {});
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);
  return release;
}
