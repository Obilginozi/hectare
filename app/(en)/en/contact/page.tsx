import { contactMetadata, ContactRoute } from "@/routes/contact";

export const metadata = contactMetadata("en");

export default function Page() {
  return <ContactRoute lang="en" />;
}
