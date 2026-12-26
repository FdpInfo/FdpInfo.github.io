import { TermsView } from "@/views/legal";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("terms", TermsView);

export { generateMetadata };
export default Page;
