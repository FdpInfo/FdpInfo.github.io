import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadMessages } from "@/lib/i18n/load";
import { Donate } from "./Donate";

export async function DonateView({ locale }: { locale: Locale }) {
  return (
    <PageMessages messages={await loadMessages(locale, ["donate"])}>
      <Donate />
    </PageMessages>
  );
}
