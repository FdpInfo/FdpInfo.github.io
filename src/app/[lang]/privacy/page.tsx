import { PrivacyView } from "@/views/legal";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("privacy", PrivacyView);

export { generateMetadata };
export default Page;
