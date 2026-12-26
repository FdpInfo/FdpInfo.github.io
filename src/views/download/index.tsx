import { getChangelog } from "@/lib/changelog";
import { MODULES, THEMES } from "@/lib/client-data";
import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadMessages } from "@/lib/i18n/load";
import { getStats } from "@/lib/stats";
import { Download } from "./Download";

export async function DownloadView({ locale }: { locale: Locale }) {
  const [{ download, check }, stats] = await Promise.all([
    loadMessages(locale, ["download", "check"]),
    getStats(),
  ]);
  const [{ name, note }] = getChangelog();
  return (
    <PageMessages messages={{ download, check }}>
      <Download
        downloads={stats.downloads}
        modules={MODULES.length}
        themes={THEMES.length}
        newest={name}
        beta={/beta/i.test(note)}
      />
    </PageMessages>
  );
}
