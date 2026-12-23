import type { ReactNode } from "react";
import { RootShell, rootMetadata, viewport } from "@/components/RootShell";

export { viewport };
export const metadata = rootMetadata("tr");

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootShell lang="tr">{children}</RootShell>;
}
