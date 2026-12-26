import type { Metadata, Viewport } from "next";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/links";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: "FDP Client",
  authors: [{ name: "Lucas Lima (Zywl)", url: "https://lucas-lima.xyz" }],
  icons: {
    icon: [
      { url: asset("/media/fdp.svg"), type: "image/svg+xml" },
      { url: asset("/media/icon-192.png"), sizes: "192x192", type: "image/png" },
    ],
    apple: asset("/media/icon-180.png"),
  },
  verification: { google: "zIob_IgP8UHBnHw9DxB9_RLmed3v9V3VEq5bmpicejA" },
};

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0c0e",
};
