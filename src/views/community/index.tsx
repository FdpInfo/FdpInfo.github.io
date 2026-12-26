import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadMessages } from "@/lib/i18n/load";
import { getStats } from "@/lib/stats";
import { Community } from "./Community";

export async function CommunityView({ locale }: { locale: Locale }) {
  const [messages, stats] = await Promise.all([
    loadMessages(locale, ["community"]),
    getStats(),
  ]);
  return (
    <PageMessages messages={messages}>
      <Community stats={stats} />
    </PageMessages>
  );
}
