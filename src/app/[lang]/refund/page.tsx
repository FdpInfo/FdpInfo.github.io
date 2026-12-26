import { RefundView } from "@/views/legal";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("refund", RefundView);

export { generateMetadata };
export default Page;
