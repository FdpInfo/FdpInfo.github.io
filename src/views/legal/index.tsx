import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadMessages } from "@/lib/i18n/load";
import { Legal, type LegalName } from "./Legal";

function legal(name: LegalName) {
  return async function View({ locale }: { locale: Locale }) {
    return (
      <PageMessages messages={await loadMessages(locale, [name])}>
        <Legal name={name} />
      </PageMessages>
    );
  };
}

export const PrivacyView = legal("privacy");
export const TosView = legal("tos");
export const TermsView = legal("terms");
export const RefundView = legal("refund");
