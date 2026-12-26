import type { Metadata } from "next";
import { Document } from "@/components/Document";
import { siteMetadata, siteViewport } from "@/components/head";
import { NotFoundView } from "@/views/notFound";

export const metadata: Metadata = {
  ...siteMetadata,
  title: "Page not found | FDP Client",
  robots: { index: false },
};
export const viewport = siteViewport;

export default function GlobalNotFound() {
  return (
    <Document locale="en">
      <NotFoundView />
    </Document>
  );
}
