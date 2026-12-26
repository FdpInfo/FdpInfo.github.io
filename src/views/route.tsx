import type { ComponentType } from "react";
import type { Locale } from "@/lib/i18n/config";
import { pageMetadata, type PageName } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export function localized(
  page: PageName,
  View: ComponentType<{ locale: Locale }>
) {
  const locale = async ({ params }: Props) => (await params).lang as Locale;
  return {
    generateMetadata: async (props: Props) =>
      pageMetadata(page, await locale(props)),
    Page: async (props: Props) => <View locale={await locale(props)} />,
  };
}
