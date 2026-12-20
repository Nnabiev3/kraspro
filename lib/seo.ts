import type { Metadata } from "next";
import { site } from "@/data/site";
import { configuredOrigin, isPreview, releaseOrigin, requireReleaseOrigin } from "./site-origin.cjs";

export function siteBaseUrl(): URL | undefined {
  const configured = configuredOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  if (process.env.NODE_ENV === "production" && !siteIsPreview()) {
    requireReleaseOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  }
  return configured ?? new URL(process.env.NODE_ENV === "production" ? releaseOrigin : "http://localhost:3485");
}

export function siteIsPreview() {
  return isPreview(process.env);
}

export function absoluteUrl(path: string): string | undefined {
  const base = siteBaseUrl();
  return base && new URL(path, base).href;
}

export function pageMetadata(title: string, description: string, pathname: string, siteName = site.name, share?: { src: string; alt: string }): Metadata {
  const canonical = absoluteUrl(pathname);
  const image = share?.src ? absoluteUrl(share.src) ?? share.src : absoluteUrl("/images/og/kraspro.png");
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: canonical,
      images: image ? [share?.src ? { url: image, alt: share.alt } : { url: image, width: 1200, height: 630, alt: siteName }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}
