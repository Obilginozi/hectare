import { distributorshipsMetadata, DistributorshipsRoute } from "@/routes/distributorships";

export const metadata = distributorshipsMetadata("tr");

export default function Page() {
  return <DistributorshipsRoute lang="tr" />;
}
