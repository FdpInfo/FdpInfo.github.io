import { getChangelog, getIssues } from "@/lib/changelog";
import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadMessages } from "@/lib/i18n/load";
import { Changelog } from "./Changelog";

export async function ChangelogsView({ locale }: { locale: Locale }) {
  const messages = await loadMessages(locale, ["changelogs"]);
  return (
    <PageMessages messages={messages}>
      <Changelog versions={getChangelog()} issues={getIssues()} />
    </PageMessages>
  );
}
