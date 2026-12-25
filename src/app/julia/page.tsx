import type { Metadata } from "next";
import { asset } from "@/lib/asset";
import { JuliaContent } from "./JuliaContent";

const PAGE_URL = "https://fdpinfo.github.io/julia/";
const TITLE = "Julia – Visual Mod for Minecraft 1.8.9 (Forge & Lunar Client)";
const DESCRIPTION =
  "Download Julia, a visual mod for Minecraft 1.8.9 with 35 animated skies, 36 3D weapons, trails and a custom HUD. One .jar for Forge and Lunar Client.";
const IMAGE = {
  url: asset("/src/resources/png/julia/og.jpg"),
  width: 1200,
  height: 630,
  alt: "Julia, a visual mod for Minecraft 1.8.9",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Julia",
  url: PAGE_URL,
  downloadUrl: PAGE_URL,
  applicationCategory: "GameApplication",
  operatingSystem: "Windows",
  softwareRequirements: "Minecraft 1.8.9 with Forge or Lunar Client",
  image: `https://fdpinfo.github.io${IMAGE.url}`,
  description: DESCRIPTION,
  author: {
    "@type": "Person",
    name: "Lucas Lima (Zywl)",
    url: "https://lucas-lima.xyz",
  },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: "Lucas Lima (Zywl)", url: "https://lucas-lima.xyz" }],
  keywords:
    "julia, julia visuals, minecraft 1.8.9 visual mod, forge 1.8.9 mod, lunar client 1.8.9 visuals, animated sky mod, 3d weapons mod, custom hud mod",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "FDP Client",
    type: "website",
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE.url],
  },
};

export default function JuliaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <JuliaContent />
    </>
  );
}
