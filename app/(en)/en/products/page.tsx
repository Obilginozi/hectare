import { productsMetadata, ProductsRoute } from "@/routes/products";

export const metadata = productsMetadata("en");

export default function Page() {
  return <ProductsRoute lang="en" />;
}
