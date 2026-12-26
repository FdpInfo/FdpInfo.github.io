import { PageMessages } from "@/lib/i18n/client";
import { loadMessages } from "@/lib/i18n/load";
import { NotFound } from "./NotFound";

export async function NotFoundView() {
  return (
    <PageMessages messages={await loadMessages("en", ["notFound"])}>
      <NotFound />
    </PageMessages>
  );
}
