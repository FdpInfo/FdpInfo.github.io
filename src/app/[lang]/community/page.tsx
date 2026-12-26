import { CommunityView } from "@/views/community";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("community", CommunityView);

export { generateMetadata };
export default Page;
