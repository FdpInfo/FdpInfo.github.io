import { pageMetadata } from "@/lib/seo";
import { TermsView } from "@/views/legal";

export const generateMetadata = () => pageMetadata("terms", "en");

export default function Page() {
  return <TermsView locale="en" />;
}
