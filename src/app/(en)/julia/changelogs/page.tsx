import { pageMetadata } from "@/lib/seo";
import { JuliaChangelogView } from "@/views/changelogs";

export const generateMetadata = () => pageMetadata("juliaChangelogs", "en");

export default function Page() {
  return <JuliaChangelogView locale="en" />;
}
