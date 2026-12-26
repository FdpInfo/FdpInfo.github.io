import { pageMetadata } from "@/lib/seo";
import { ModulesView } from "@/views/modules";

export const generateMetadata = () => pageMetadata("modules", "en");

export default function Page() {
  return <ModulesView locale="en" />;
}
