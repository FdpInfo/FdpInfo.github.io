import { pageMetadata } from "@/lib/seo";
import { HomeView } from "@/views/home";

export const generateMetadata = () => pageMetadata("home", "en");

export default function Page() {
  return <HomeView locale="en" />;
}
