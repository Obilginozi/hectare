import { trade } from "@/lib/content";
import { partnerOf, referencePriority, type PartnerInfo } from "@/lib/partners";

export type Reference = { key: string; id: string; name: string; info: PartnerInfo; country: string };

const all: Reference[] = [
  { country: "Cezayir", works: ["CNH"] as readonly string[] },
  ...trade,
].flatMap((item) =>
  item.works.map((id) => {
    const info = partnerOf(id);
    return { key: `${item.country}-${id}`, id, name: info.display ?? id, info, country: item.country };
  }),
);

const rank = (id: string) => {
  const i = (referencePriority as readonly string[]).indexOf(id);
  return i === -1 ? referencePriority.length : i;
};

/** Every partner, with CNH, LEMKEN, FIELDKING, JICS and Copenhagen Global first. */
export const orderedReferences: Reference[] = all
  .map((r, i) => ({ r, i }))
  .sort((a, b) => rank(a.r.id) - rank(b.r.id) || a.i - b.i)
  .map(({ r }) => r);
