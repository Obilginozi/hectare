import { redirect } from "next/navigation";
import { allTractorModelParams, findTractorModel } from "@/lib/newholland";

type Props = { params: Promise<{ seri: string; model: string }> };

export function generateStaticParams() {
  return allTractorModelParams();
}

export const dynamicParams = false;

/** Legacy per-model URLs redirect into the series product page with model selector. */
export default async function TractorModelRedirect({ params }: Props) {
  const { seri, model } = await params;
  const match = findTractorModel(seri, model);
  if (!match) {
    redirect(`/traktorler/${seri}`);
  }
  redirect(`/traktorler/${seri}?model=${model}`);
}
