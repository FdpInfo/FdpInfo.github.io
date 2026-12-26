import {
  CLIENT_BUG,
  CLIENT_CONTRIBUTING,
  CLIENT_IDEA,
  CLIENT_OFFICIAL,
  CLIENT_RELEASES,
  CLIENT_REPO,
  JULIA_BUG,
  JULIA_CONTRIBUTING,
  JULIA_IDEA,
  JULIA_OFFICIAL,
  JULIA_REPO,
  ZAVZ_BUG,
  ZAVZ_CONTRIBUTING,
  ZAVZ_IDEA,
  ZAVZ_OFFICIAL,
  ZAVZ_RELEASES,
  ZAVZ_REPO,
} from "./links";

export type ProductKey = "fdp" | "julia" | "zavz";

type Tab = {
  key: "download" | "modules" | "features" | "changelog";
  path: string;
  hash?: string;
};

export type Product = {
  key: ProductKey;
  name: string;
  home: string;
  icon: string;
  official: string;
  repo: string;
  bug: string;
  idea: string;
  guide: string;
  releases: string;
  changelog: string;
  community: string;
  support: string;
  play: string | null;
  tabs: Tab[];
};

function own(home: string, features: string): Tab[] {
  return [
    { key: "download", path: home, hash: "#download" },
    { key: "features", path: home, hash: features },
    { key: "changelog", path: `${home}changelogs/` },
  ];
}

export const PRODUCTS: Record<ProductKey, Product> = {
  fdp: {
    key: "fdp",
    name: "FDP Client",
    home: "/",
    icon: "/media/fdp.svg",
    official: CLIENT_OFFICIAL,
    repo: CLIENT_REPO,
    bug: CLIENT_BUG,
    idea: CLIENT_IDEA,
    guide: CLIENT_CONTRIBUTING,
    releases: CLIENT_RELEASES,
    changelog: "/changelogs/",
    community: "/community/",
    support: "/#support",
    play: null,
    tabs: [
      { key: "download", path: "/download/" },
      { key: "modules", path: "/modules/" },
      { key: "changelog", path: "/changelogs/" },
    ],
  },
  julia: {
    key: "julia",
    name: "Julia",
    home: "/julia/",
    icon: "/media/julia/icon.webp",
    official: JULIA_OFFICIAL,
    repo: JULIA_REPO,
    bug: JULIA_BUG,
    idea: JULIA_IDEA,
    guide: JULIA_CONTRIBUTING,
    releases: `${JULIA_REPO}/releases`,
    changelog: "/julia/changelogs/",
    community: "/julia/#support",
    support: "/julia/#support",
    play: "/julia/#changes",
    tabs: own("/julia/", "#changes"),
  },
  zavz: {
    key: "zavz",
    name: "ZAVZ",
    home: "/zavz/",
    icon: "/media/zavz/icon.webp",
    official: ZAVZ_OFFICIAL,
    repo: ZAVZ_REPO,
    bug: ZAVZ_BUG,
    idea: ZAVZ_IDEA,
    guide: ZAVZ_CONTRIBUTING,
    releases: ZAVZ_RELEASES,
    changelog: "/zavz/changelogs/",
    community: "/zavz/#support",
    support: "/zavz/#support",
    play: "/zavz/#install",
    tabs: own("/zavz/", "#features"),
  },
};

export const PRODUCT_LIST = [PRODUCTS.fdp, PRODUCTS.julia, PRODUCTS.zavz];

export function productAt(path: string): Product {
  return (
    PRODUCT_LIST.find(({ key, home }) => key !== "fdp" && path.startsWith(home)) ??
    PRODUCTS.fdp
  );
}
