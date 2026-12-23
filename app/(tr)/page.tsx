import { homeMetadata, HomeRoute } from "@/routes/home";

export const metadata = homeMetadata("tr");

export default function Page() {
  return <HomeRoute />;
}
