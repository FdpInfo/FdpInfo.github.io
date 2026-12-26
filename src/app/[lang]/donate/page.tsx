import { DonateView } from "@/views/donate";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("donate", DonateView);

export { generateMetadata };
export default Page;
