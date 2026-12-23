import type { Metadata } from "next";
import { allTractorModelParams } from "@/lib/newholland";
import { tractorModelMetadata, TractorModelRoute } from "@/routes/tractor";

type Props = { params: Promise<{ seri: string; model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allTractorModelParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { seri, model } = await params;
  return tractorModelMetadata("tr", seri, model);
}

export default async function Page({ params }: Props) {
  const { seri, model } = await params;
  return <TractorModelRoute lang="tr" seri={seri} model={model} />;
}
