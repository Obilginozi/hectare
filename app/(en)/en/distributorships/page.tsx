import { distributorshipsMetadata, DistributorshipsRoute } from "@/routes/distributorships";

export const metadata = distributorshipsMetadata("en");

export default function Page() {
  return <DistributorshipsRoute lang="en" />;
}
