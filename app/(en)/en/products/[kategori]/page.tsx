import type { Metadata } from "next";
import { categoryMetadata, CategoryRoute, categoryParams } from "@/routes/category";

type Props = { params: Promise<{ kategori: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  return categoryMetadata("en", kategori);
}

export default async function Page({ params }: Props) {
  const { kategori } = await params;
  return <CategoryRoute lang="en" kategori={kategori} />;
}
