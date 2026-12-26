import { pageMetadata } from "@/lib/seo";
import { DownloadView } from "@/views/download";

export const generateMetadata = () => pageMetadata("download", "en");

export default function Page() {
  return <DownloadView locale="en" />;
}
