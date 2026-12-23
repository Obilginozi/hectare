import type { Metadata } from "next";
import { allConstructionModelParams } from "@/lib/newholland";
import { constructionModelMetadata, ConstructionModelRoute } from "@/routes/construction-model";

type Props = { params: Promise<{ slug: string; model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allConstructionModelParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, model } = await params;
  return constructionModelMetadata("tr", slug, model);
}

export default async function Page({ params }: Props) {
  const { slug, model } = await params;
  return <ConstructionModelRoute lang="tr" slug={slug} model={model} />;
}
