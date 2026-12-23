import { aboutMetadata, AboutRoute } from "@/routes/about";

export const metadata = aboutMetadata("tr");

export default function Page() {
  return <AboutRoute lang="tr" />;
}
