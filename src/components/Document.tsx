import "remixicon/fonts/remixicon.css";
import "@/app/globals.css";
import Script from "next/script";
import type { ReactNode } from "react";
import { DEFAULT_ON } from "@/gui/live";
import { I18nProvider } from "@/lib/i18n/client";
import { htmlLang, type Locale } from "@/lib/i18n/config";
import { loadMessages } from "@/lib/i18n/load";
import { bootScript } from "./boot";
import { FONTS } from "./fonts";
import { Shell } from "./Shell";

const ANALYTICS = "G-3QHFR8NBFS";

export async function Document({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const messages = await loadMessages(locale, ["common"]);
  return (
    <html
      lang={htmlLang(locale)}
      className={FONTS}
      data-mods={DEFAULT_ON.join(" ")}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript(locale) }} />
      </head>
      <body>
        <I18nProvider locale={locale} messages={messages}>
          <Shell>{children}</Shell>
        </I18nProvider>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS}`}
          strategy="lazyOnload"
        />
        <Script id="gtag" strategy="lazyOnload">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${ANALYTICS}");`}
        </Script>
      </body>
    </html>
  );
}
