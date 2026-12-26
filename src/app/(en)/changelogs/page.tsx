import { pageMetadata } from "@/lib/seo";
import { ChangelogsView } from "@/views/changelogs";

export const generateMetadata = () => pageMetadata("changelogs", "en");

export default function Page() {
  return <ChangelogsView locale="en" />;
}
