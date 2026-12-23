import type { ReactNode } from "react";
import { RootShell, rootMetadata, viewport } from "@/components/RootShell";

export { viewport };
export const metadata = rootMetadata("en");

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootShell lang="en">{children}</RootShell>;
}
