import { ZavzChangelogView } from "@/views/changelogs";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("zavzChangelogs", ZavzChangelogView);

export { generateMetadata };
export default Page;
