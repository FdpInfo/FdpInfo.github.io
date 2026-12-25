// Plain constants with no server-only dependencies (no fs/path), safe to import
// from client components. community-data.ts re-exports these for server callers.
export const GITHUB_RELEASES = "https://github.com/SkidderMC/FDPClient/releases";
export const GITHUB_REPO = "https://github.com/SkidderMC/FDPClient/";
export const GITHUB_ISSUES = "https://github.com/SkidderMC/FDPClient/issues";
export const GITHUB_ISSUE_NEW =
  "https://github.com/SkidderMC/FDPClient/issues/new";

export const OFFICIAL_SITE = "https://lucas-lima.xyz/archives/fdpclient";
export const FDP_BUILDS_ENDPOINT =
  "https://lucas-lima.xyz/api/mods/fdpclient/latest-build";
export const FDP_LUNAR_GUIDE =
  "https://github.com/SkidderMC/FDPClient/blob/main/docs/LUNAR.md";
export const JULIA_REPO = "https://github.com/opZywl/JuliaVisuals";
export const JULIA_RELEASES = `${JULIA_REPO}/releases/latest`;
export const JULIA_ACTIONS = `${JULIA_REPO}/actions/workflows/build.yml?query=branch%3Amain`;
export const JULIA_ISSUE_NEW = `${JULIA_REPO}/issues/new`;
export const JULIA_GUIDE = `${JULIA_REPO}/blob/main/docs/INSTALLING.md`;
export const JULIA_OFFICIAL_SITE =
  "https://lucas-lima.xyz/archives/julia-visuals";
export const JULIA_BUILDS_ENDPOINT =
  "https://lucas-lima.xyz/api/mods/julia-visuals/latest-build";
export const JAVA_8 = "https://www.java.com/download/";
export const FORGE_189 =
  "https://files.minecraftforge.net/net/minecraftforge/forge/index_1.8.9.html";
export const ZAVZ_REPO = "https://github.com/opZywl/Zavz";
export const ZAVZ_OFFICIAL_SITE = "https://lucas-lima.xyz/archives/zavz-inject";

export const FALLBACK_DOWNLOADS = 100000;
