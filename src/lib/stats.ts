const API = "https://api.github.com/repos/SkidderMC/FDPClient";

export type Stats = {
  stars: number;
  forks: number;
  commits: number;
  contributors: number;
  downloads: number;
};

const FALLBACK: Stats = {
  stars: 535,
  forks: 196,
  commits: 7764,
  contributors: 88,
  downloads: 334425,
};

async function request(path: string): Promise<Response> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(`${API}${path}`, {
    cache: "force-cache",
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "fdpclient-site",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  return response;
}

async function countPages(path: string): Promise<number> {
  const response = await request(path);
  const last = response.headers.get("link")?.match(/[?&]page=(\d+)>; rel="last"/);
  return last ? Number(last[1]) : 0;
}

async function countDownloads(): Promise<number> {
  const releases: { assets?: { download_count?: number }[] }[] = await (
    await request("/releases?per_page=100")
  ).json();
  return releases
    .flatMap(({ assets }) => assets ?? [])
    .reduce((sum, { download_count }) => sum + (download_count ?? 0), 0);
}

async function load(): Promise<Stats> {
  const [repo, commits, contributors, downloads] = await Promise.allSettled([
    request("").then((response) => response.json()),
    countPages("/commits?per_page=1"),
    countPages("/contributors?per_page=1"),
    countDownloads(),
  ]);
  const info = repo.status === "fulfilled" ? repo.value : {};
  const value = (result: PromiseSettledResult<number>, fallback: number) =>
    result.status === "fulfilled" && result.value > 0 ? result.value : fallback;
  return {
    stars: info.stargazers_count || FALLBACK.stars,
    forks: info.forks_count || FALLBACK.forks,
    commits: value(commits, FALLBACK.commits),
    contributors: value(contributors, FALLBACK.contributors),
    downloads: value(downloads, FALLBACK.downloads),
  };
}

let stats: Promise<Stats> | undefined;

export function getStats(): Promise<Stats> {
  stats ??= load();
  return stats;
}
