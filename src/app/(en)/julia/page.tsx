import { pageMetadata } from "@/lib/seo";
import { JuliaView } from "@/views/julia";

export const generateMetadata = () => pageMetadata("julia", "en");

export default function Page() {
  return <JuliaView locale="en" />;
}
