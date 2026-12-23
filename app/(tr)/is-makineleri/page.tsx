import { constructionMetadata, ConstructionRoute } from "@/routes/construction";

export const metadata = constructionMetadata("tr");

export default function Page() {
  return <ConstructionRoute lang="tr" />;
}
