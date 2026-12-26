import { pageMetadata } from "@/lib/seo";
import { PrivacyView } from "@/views/legal";

export const generateMetadata = () => pageMetadata("privacy", "en");

export default function Page() {
  return <PrivacyView locale="en" />;
}
