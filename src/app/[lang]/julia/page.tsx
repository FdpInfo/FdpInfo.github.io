import { JuliaView } from "@/views/julia";
import { localized } from "@/views/route";

const { Page, generateMetadata } = localized("julia", JuliaView);

export { generateMetadata };
export default Page;
