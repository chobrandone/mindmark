import type { Metadata } from "next";
import "../globals.css";
import { fontVars, siteUrl } from "../fonts";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Admin", template: "%s · Admin — Mind Mark International" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVars}>
      <body>{children}</body>
    </html>
  );
}
