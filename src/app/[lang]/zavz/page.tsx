import { localized } from "@/views/route";
import { ZavzView } from "@/views/zavz";

const { Page, generateMetadata } = localized("zavz", ZavzView);

export { generateMetadata };
export default Page;
