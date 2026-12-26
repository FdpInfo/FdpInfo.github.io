import { pageMetadata } from "@/lib/seo";
import { ZavzView } from "@/views/zavz";

export const generateMetadata = () => pageMetadata("zavz", "en");

export default function Page() {
  return <ZavzView locale="en" />;
}
