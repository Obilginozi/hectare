import { aboutMetadata, AboutRoute } from "@/routes/about";

export const metadata = aboutMetadata("en");

export default function Page() {
  return <AboutRoute lang="en" />;
}
