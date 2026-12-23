import type { Metadata } from "next";
import { productMetadata, ProductRoute, productParams } from "@/routes/product";

type Props = { params: Promise<{ kategori: string; kod: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return productParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori, kod } = await params;
  return productMetadata("en", kategori, kod);
}

export default async function Page({ params }: Props) {
  const { kategori, kod } = await params;
  return <ProductRoute lang="en" kategori={kategori} kod={kod} />;
}
