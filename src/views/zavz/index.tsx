import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadMessages } from "@/lib/i18n/load";
import { zavzJsonLd } from "@/lib/seo";
import { Zavz } from "./Zavz";

export async function ZavzView({ locale }: { locale: Locale }) {
  const [{ zavz, check }, { meta }] = await Promise.all([
    loadMessages(locale, ["zavz", "check"]),
    loadMessages(locale, ["meta"]),
  ]);
  return (
    <PageMessages messages={{ zavz, check }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(zavzJsonLd(meta.zavz.description)),
        }}
      />
      <Zavz />
    </PageMessages>
  );
}
