import { Home } from "@/components/Home";
import { defaultDescription, pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  description: defaultDescription,
  path: "/",
  keywords: [
    ...siteKeywords,
    "tarım makineleri satışı",
    "LEMKEN Türkiye",
    "FIELDKING Türkiye",
  ],
});

export default function HomePage() {
  return <Home />;
}
