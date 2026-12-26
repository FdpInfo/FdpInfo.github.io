import { pageMetadata } from "@/lib/seo";
import { ZavzChangelogView } from "@/views/changelogs";

export const generateMetadata = () => pageMetadata("zavzChangelogs", "en");

export default function Page() {
  return <ZavzChangelogView locale="en" />;
}
