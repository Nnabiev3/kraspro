import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import { site } from "@/data/site";
import { siteBaseUrl } from "@/lib/seo";
import "./globals.css";

const mulish = Mulish({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-mulish",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: siteBaseUrl(),
  title: site.name,
  description: "Home remodeling and restoration in Maryland.",
};

/** Provides the document shell and brand fonts for all pages. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={mulish.variable}>
      <body>{children}</body>
    </html>
  );
}
