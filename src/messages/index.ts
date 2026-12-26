import type changelogs from "./en/changelogs";
import type check from "./en/check";
import type common from "./en/common";
import type community from "./en/community";
import type donate from "./en/donate";
import type download from "./en/download";
import type home from "./en/home";
import type julia from "./en/julia";
import type meta from "./en/meta";
import type modules from "./en/modules";
import type notFound from "./en/notFound";
import type privacy from "./en/privacy";
import type refund from "./en/refund";
import type skies from "./en/skies";
import type terms from "./en/terms";
import type tos from "./en/tos";
import type zavz from "./en/zavz";

export type Messages = {
  changelogs: typeof changelogs;
  check: typeof check;
  common: typeof common;
  community: typeof community;
  donate: typeof donate;
  download: typeof download;
  home: typeof home;
  julia: typeof julia;
  meta: typeof meta;
  modules: typeof modules;
  notFound: typeof notFound;
  privacy: typeof privacy;
  refund: typeof refund;
  skies: typeof skies;
  terms: typeof terms;
  tos: typeof tos;
  zavz: typeof zavz;
};

export type LegalDocument = Messages["privacy"];
