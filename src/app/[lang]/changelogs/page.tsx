import { ChangelogsView } from "@/views/changelogs";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("changelogs", ChangelogsView);

export { generateMetadata };
export default Page;
