import data from "@/data/client.json";
import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadDescriptions } from "@/lib/i18n/descriptions";
import { loadMessages } from "@/lib/i18n/load";
import { Catalogue } from "./Catalogue";

export async function ModulesView({ locale }: { locale: Locale }) {
  const [{ modules }, about] = await Promise.all([
    loadMessages(locale, ["modules"]),
    loadDescriptions(locale),
  ]);
  return (
    <PageMessages messages={{ modules }}>
      <Catalogue about={about} commit={data.commit} />
    </PageMessages>
  );
}
