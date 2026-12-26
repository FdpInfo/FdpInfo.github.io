import { pageMetadata } from "@/lib/seo";
import { TosView } from "@/views/legal";

export const generateMetadata = () => pageMetadata("tos", "en");

export default function Page() {
  return <TosView locale="en" />;
}
