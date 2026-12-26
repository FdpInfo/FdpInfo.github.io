import { ModulesView } from "@/views/modules";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("modules", ModulesView);

export { generateMetadata };
export default Page;
