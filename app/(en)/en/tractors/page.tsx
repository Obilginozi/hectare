import { tractorsMetadata, TractorsRoute } from "@/routes/tractors";

export const metadata = tractorsMetadata("en");

export default function Page() {
  return <TractorsRoute lang="en" />;
}
