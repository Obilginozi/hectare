import type { Metadata } from "next";
import { allTractorSeriesParams } from "@/lib/newholland";
import { tractorSeriesMetadata, TractorSeriesRoute } from "@/routes/tractor";

type Props = { params: Promise<{ seri: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allTractorSeriesParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { seri } = await params;
  return tractorSeriesMetadata("tr", seri);
}

export default async function Page({ params }: Props) {
  const { seri } = await params;
  return <TractorSeriesRoute lang="tr" seri={seri} />;
}
