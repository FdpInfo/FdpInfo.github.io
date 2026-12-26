import { DownloadView } from "@/views/download";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("download", DownloadView);

export { generateMetadata };
export default Page;
