import { getChangelog, getIssues } from "@/lib/changelog";
import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadMessages } from "@/lib/i18n/load";
import type { ProductKey } from "@/lib/products";
import { Changelog } from "./Changelog";

function viewOf(product: ProductKey) {
  return async function View({ locale }: { locale: Locale }) {
    const messages = await loadMessages(locale, ["changelogs"]);
    return (
      <PageMessages messages={messages}>
        <Changelog
          product={product}
          versions={getChangelog(product)}
          issues={product === "fdp" ? getIssues() : undefined}
        />
      </PageMessages>
    );
  };
}

export const ChangelogsView = viewOf("fdp");
export const JuliaChangelogView = viewOf("julia");
export const ZavzChangelogView = viewOf("zavz");
