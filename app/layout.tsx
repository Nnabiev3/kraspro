import type { Metadata } from "next";
import { Wix_Madefor_Text } from "next/font/google";
import { site } from "@/data/site";
import { siteBaseUrl, siteIsPreview } from "@/lib/seo";
import "./globals.css";

const wixMadeforText = Wix_Madefor_Text({
  subsets: ["latin", "cyrillic"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-wix-madefor-text",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: siteBaseUrl(),
  robots: siteIsPreview() ? { index: false, follow: false } : undefined,
  title: site.name,
  description: "Home remodeling and restoration in Maryland.",
};

/** Provides the document shell and brand fonts for all pages. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={wixMadeforText.variable}>
      <body>{children}</body>
    </html>
  );
}
