import { constructionMetadata, ConstructionRoute } from "@/routes/construction";

export const metadata = constructionMetadata("en");

export default function Page() {
  return <ConstructionRoute lang="en" />;
}
