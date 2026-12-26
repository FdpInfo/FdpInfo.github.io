import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadMessages } from "@/lib/i18n/load";
import { juliaJsonLd } from "@/lib/seo";
import { Julia } from "./Julia";

export async function JuliaView({ locale }: { locale: Locale }) {
  const [{ julia, check }, { meta }] = await Promise.all([
    loadMessages(locale, ["julia", "check"]),
    loadMessages(locale, ["meta"]),
  ]);
  return (
    <PageMessages messages={{ julia, check }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(juliaJsonLd(meta.julia.description)),
        }}
      />
      <Julia />
    </PageMessages>
  );
}
