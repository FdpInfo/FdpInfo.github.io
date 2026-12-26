import { TosView } from "@/views/legal";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("tos", TosView);

export { generateMetadata };
export default Page;
