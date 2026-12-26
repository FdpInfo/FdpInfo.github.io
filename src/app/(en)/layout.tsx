import type { ReactNode } from "react";
import { Document } from "@/components/Document";
import { siteMetadata, siteViewport } from "@/components/head";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
