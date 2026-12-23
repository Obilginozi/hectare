import { galleryMetadata, GalleryRoute } from "@/routes/gallery";

export const metadata = galleryMetadata("en");

export default function Page() {
  return <GalleryRoute lang="en" />;
}
