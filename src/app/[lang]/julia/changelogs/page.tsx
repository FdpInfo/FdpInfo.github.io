import { JuliaChangelogView } from "@/views/changelogs";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("juliaChangelogs", JuliaChangelogView);

export { generateMetadata };
export default Page;
