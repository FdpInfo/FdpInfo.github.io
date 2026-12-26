import type { ReactNode } from "react";
import { Document } from "@/components/Document";
import { siteMetadata, siteViewport } from "@/components/head";
import { TRANSLATED, type Locale } from "@/lib/i18n/config";

export const metadata = siteMetadata;
export const viewport = siteViewport;
export const dynamicParams = false;

export function generateStaticParams() {
  return TRANSLATED.map(({ code }) => ({ lang: code }));
}

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <Document locale={lang as Locale}>{children}</Document>;
}
