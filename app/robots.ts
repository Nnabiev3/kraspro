import type { MetadataRoute } from "next";
import { absoluteUrl, siteIsPreview } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: siteIsPreview() ? undefined : absoluteUrl("/sitemap.xml"),
  };
}
