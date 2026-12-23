import { galleryMetadata, GalleryRoute } from "@/routes/gallery";

export const metadata = galleryMetadata("tr");

export default function Page() {
  return <GalleryRoute lang="tr" />;
}
