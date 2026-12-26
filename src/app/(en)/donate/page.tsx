import { pageMetadata } from "@/lib/seo";
import { DonateView } from "@/views/donate";

export const generateMetadata = () => pageMetadata("donate", "en");

export default function Page() {
  return <DonateView locale="en" />;
}
