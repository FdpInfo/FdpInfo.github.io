import { pageMetadata } from "@/lib/seo";
import { CommunityView } from "@/views/community";

export const generateMetadata = () => pageMetadata("community", "en");

export default function Page() {
  return <CommunityView locale="en" />;
}
