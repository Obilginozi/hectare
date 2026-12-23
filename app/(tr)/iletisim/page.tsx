import { contactMetadata, ContactRoute } from "@/routes/contact";

export const metadata = contactMetadata("tr");

export default function Page() {
  return <ContactRoute lang="tr" />;
}
