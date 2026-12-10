import { Home } from "@/components/Home";
import { defaultDescription, pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  description: defaultDescription,
  path: "/",
  keywords: [
    ...siteKeywords,
    "tarım makineleri satışı",
    "New Holland bayi",
    "LEMKEN Türkiye",
    "FIELDKING Türkiye",
    "hassas tarım",
  ],
});

export default function HomePage() {
  return <Home />;
}
