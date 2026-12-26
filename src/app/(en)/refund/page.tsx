import { pageMetadata } from "@/lib/seo";
import { RefundView } from "@/views/legal";

export const generateMetadata = () => pageMetadata("refund", "en");

export default function Page() {
  return <RefundView locale="en" />;
}
