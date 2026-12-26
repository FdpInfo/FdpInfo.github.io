import { HomeView } from "@/views/home";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("home", HomeView);

export { generateMetadata };
export default Page;
