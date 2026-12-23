import type { Metadata } from "next";
import { NotFoundMessage } from "@/components/NotFoundMessage";
import { RootShell } from "@/components/RootShell";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı | Hectare AŞ",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="tr">
      <NotFoundMessage />
    </RootShell>
  );
}
