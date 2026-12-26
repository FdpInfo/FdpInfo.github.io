import {
  CLIENT_ISSUE_NEW,
  CLIENT_RELEASES,
  CLIENT_REPO,
  JULIA_ISSUE_NEW,
  JULIA_REPO,
  ZAVZ_ISSUE_NEW,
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
  repo: string;
  issue: string;
  releases: string;
  changelog: string;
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
    repo: CLIENT_REPO,
    issue: CLIENT_ISSUE_NEW,
    releases: CLIENT_RELEASES,
    changelog: "/changelogs/",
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
    repo: JULIA_REPO,
    issue: JULIA_ISSUE_NEW,
    releases: `${JULIA_REPO}/releases`,
    changelog: "/julia/changelogs/",
    tabs: own("/julia/", "#changes"),
  },
  zavz: {
    key: "zavz",
    name: "ZAVZ",
    home: "/zavz/",
    icon: "/media/zavz/icon.webp",
    repo: ZAVZ_REPO,
    issue: ZAVZ_ISSUE_NEW,
    releases: ZAVZ_RELEASES,
    changelog: "/zavz/changelogs/",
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
