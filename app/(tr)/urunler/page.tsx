import { productsMetadata, ProductsRoute } from "@/routes/products";

export const metadata = productsMetadata("tr");

export default function Page() {
  return <ProductsRoute lang="tr" />;
}
