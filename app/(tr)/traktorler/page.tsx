import { tractorsMetadata, TractorsRoute } from "@/routes/tractors";

export const metadata = tractorsMetadata("tr");

export default function Page() {
  return <TractorsRoute lang="tr" />;
}
