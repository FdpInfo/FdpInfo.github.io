import { CLIENT_BUILDS, JULIA_BUILDS_API, ZAVZ_BUILDS_API } from "./links";

export type BuildChannel =
  | "actions"
  | "release"
  | "releases-page"
  | "unavailable";
export type HashScope =
  | "GitHub Actions ZIP"
  | "GitHub Actions JAR"
  | "release JAR";

export type Build<Kind extends string = string> = {
  kind: Kind;
  channel: BuildChannel;
  name: string | null;
  size: number | null;
  commit: string | null;
  sha256: string | null;
  hashScope: HashScope | null;
  download: string | null;
  sourceUrl: string | null;
  workflowUrl: string | null;
  publishedAt: string | null;
};

export type Builds<Kind extends string> = Record<Kind, Build<Kind> | null>;

export type BuildSource<Kind extends string> = {
  endpoint: string;
  repoPath: string;
  channels: Record<Kind, readonly BuildChannel[]>;
};

export const FDP_BUILDS: BuildSource<"forge" | "inject"> = {
  endpoint: CLIENT_BUILDS,
  repoPath: "/SkidderMC/FDPClient",
  channels: {
    forge: ["actions", "release", "releases-page"],
    inject: ["actions", "release", "unavailable"],
  },
};

export const JULIA_BUILDS: BuildSource<"build" | "release"> = {
  endpoint: JULIA_BUILDS_API,
  repoPath: "/opZywl/JuliaVisuals",
  channels: {
    build: ["actions", "release", "releases-page"],
    release: ["release", "releases-page"],
  },
};

export const ZAVZ_BUILDS: BuildSource<"beta"> = {
  endpoint: ZAVZ_BUILDS_API,
  repoPath: "/opZywl/Zavz",
  channels: { beta: ["actions", "releases-page"] },
};

const SCOPES: readonly HashScope[] = [
  "GitHub Actions ZIP",
  "GitHub Actions JAR",
  "release JAR",
];
const SHA256 = /^[a-f0-9]{64}$/;
const COMMIT = /^[a-f0-9]{7,40}$/i;
const FILE_NAME = /^[\w.+-]{1,200}$/;
const DATE = /^\d{4}-\d\d-\d\dT[\d:.]+Z$/;
export const TIMEOUT_MS = 12000;

const pending = new Map<string, Promise<unknown>>();

export function buildKinds<Kind extends string>(
  source: BuildSource<Kind>
): Kind[] {
  return Object.keys(source.channels) as Kind[];
}

function optional(
  value: unknown,
  pattern: RegExp
): value is string | null | undefined {
  return (
    value === null ||
    value === undefined ||
    (typeof value === "string" && pattern.test(value))
  );
}

function trustedUrl(
  value: unknown,
  source: BuildSource<string>,
  allowApi: boolean
): string | null {
  if (typeof value !== "string") return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port) {
    return null;
  }
  const { repoPath } = source;
  const repo =
    url.hostname === "github.com" &&
    (url.pathname === repoPath || url.pathname.startsWith(`${repoPath}/`));
  const apiRoot = new URL(".", source.endpoint);
  const api =
    allowApi &&
    url.hostname === apiRoot.hostname &&
    url.pathname.startsWith(apiRoot.pathname);
  return repo || api ? url.href : null;
}

function parseBuild<Kind extends string>(
  value: unknown,
  source: BuildSource<Kind>,
  kind: Kind
): Build<Kind> | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const channel = source.channels[kind].find((item) => item === raw.channel);
  if (raw.kind !== kind || !channel) return null;
  const { name, size, commit, sha256, publishedAt } = raw;
  if (
    !optional(name, FILE_NAME) ||
    !optional(commit, COMMIT) ||
    !optional(sha256, SHA256) ||
    !optional(publishedAt, DATE)
  ) {
    return null;
  }
  const download =
    channel === "unavailable" ? null : trustedUrl(raw.download, source, true);
  if (channel !== "unavailable" && !download) return null;
  return {
    kind,
    channel,
    name: name ?? null,
    size: typeof size === "number" && size > 0 ? size : null,
    commit: commit ? commit.toLowerCase() : null,
    sha256: sha256 ?? null,
    hashScope: SCOPES.find((item) => item === raw.hashScope) ?? null,
    download,
    sourceUrl: trustedUrl(raw.sourceUrl, source, false),
    workflowUrl: trustedUrl(raw.workflowUrl, source, false),
    publishedAt: publishedAt ?? null,
  };
}

export function parseBuilds<Kind extends string>(
  source: BuildSource<Kind>,
  data: unknown
): Builds<Kind> | null {
  if (!data || typeof data !== "object") return null;
  const raw = data as Record<string, unknown>;
  const builds = {} as Builds<Kind>;
  let found = false;
  for (const kind of buildKinds(source)) {
    builds[kind] = parseBuild(raw[kind], source, kind);
    found ||= builds[kind] !== null;
  }
  return found ? builds : null;
}

export function deadline(ms: number): AbortSignal | undefined {
  if (typeof AbortController === "undefined") return undefined;
  if (typeof AbortSignal.timeout === "function") return AbortSignal.timeout(ms);
  const controller = new AbortController();
  setTimeout(() => controller.abort(), ms);
  return controller.signal;
}

async function requestBuilds<Kind extends string>(
  source: BuildSource<Kind>
): Promise<Builds<Kind>> {
  const response = await fetch(`${source.endpoint}?format=json&kind=all`, {
    mode: "cors",
    credentials: "omit",
    headers: { Accept: "application/json" },
    signal: deadline(TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`Build metadata request failed (${response.status})`);
  }
  const builds = parseBuilds(source, await response.json());
  if (!builds) throw new Error("Build metadata is malformed");
  return builds;
}

export function loadBuilds<Kind extends string>(
  source: BuildSource<Kind>
): Promise<Builds<Kind>> {
  let request = pending.get(source.endpoint) as
    | Promise<Builds<Kind>>
    | undefined;
  if (!request) {
    request = requestBuilds(source).catch((error: unknown) => {
      pending.delete(source.endpoint);
      throw error;
    });
    pending.set(source.endpoint, request);
  }
  return request;
}
