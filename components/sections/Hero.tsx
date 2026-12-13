import Image from "next/image";
import type { ReactNode } from "react";
import ServiceJumpLink from "@/components/service/ServiceJumpLink";
import { ArrowDown, ArrowUpRight, Check, MapPin, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { readSite } from "@/lib/cms/public";
import { homeHero, homeHeroMobilePhoto } from "@/data/home";
import { isConfirmed } from "@/data/site";
import type { Service } from "@/data/services";
import BusinessCredentials, { CredentialBar } from "./BusinessCredentials";

type HeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: Service["heroImage"];
  imageSize?: { width: number; height: number };
  imageCaption?: string;
  home?: boolean;
  workHref?: string;
  quoteHref?: string;
  mobileImage?: string;
  mobileDescription?: string;
  mobileQuoteLabel?: string;
  mobileWorkLabel?: string;
  reviewsHref?: string;
  servicePresentation?: boolean;
  breadcrumb?: ReactNode;
};

const trustKeys = ["licensed", "insured", "itemizedQuotes", "noCommissionSales"] as const;
const mobileHeroMedia = "(width < 768px)";

/** Introduces the page and its quote action, with a phone link when configured. */
export default async function Hero({
  eyebrow, title, description, image, imageSize, imageCaption, home = false, workHref, quoteHref = "/contact",
  mobileImage, mobileDescription, mobileQuoteLabel, mobileWorkLabel, reviewsHref, servicePresentation = false, breadcrumb,
}: HeroProps) {
  const site = await readSite();
  if (home) {
    const mobileSize = mobileImage === homeHeroMobilePhoto.src
      ? { width: homeHeroMobilePhoto.width, height: homeHeroMobilePhoto.height }
      : undefined;
    const desktopSize = image.src === homeHero.image.src ? { width: 1752, height: 897 } : imageSize;
    return (
      <section aria-labelledby="hero-title" className="home-hero contrast-block relative flex flex-col overflow-hidden bg-navy">
        <div className="home-hero-photo absolute inset-0 -z-10">
          {mobileImage ? (
            <picture>
              {mobileSize && <source media={mobileHeroMedia} type="image/avif" srcSet={homeHeroMobilePhoto.avif} {...mobileSize} />}
              <source media={mobileHeroMedia} type={mobileSize ? "image/webp" : undefined} srcSet={mobileImage} {...mobileSize} />
              {/* eslint-disable-next-line @next/next/no-img-element -- Native picture selects the only image to fetch. */}
              <img src={image.src} alt={image.alt} {...desktopSize} fetchPriority="high" decoding="async" loading="eager"
                className="absolute inset-0 h-full w-full object-cover" />
            </picture>
          ) : (
            <Image src={image.src} alt={image.alt} fill priority unoptimized sizes="100vw" className="object-cover" />
          )}
        </div>
        <Container className="home-hero-inner flex flex-1 flex-col">
          <div className="home-hero-main flex flex-1 items-start pt-6 md:items-center md:py-8">
            <div className="w-full max-w-[31rem] max-md:max-w-none md:max-w-[50%]">
              <p className="home-hero-location mb-4 hidden items-center gap-2 text-sm font-medium text-copy md:flex">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                {eyebrow}
              </p>
              <h1 id="hero-title" className="home-hero-title font-heading font-bold text-white">{title}</h1>
              <p className="home-hero-desktop-description mt-4 hidden max-w-md text-base leading-relaxed text-copy sm:mt-5 sm:text-lg md:block">{description}</p>
              <p className="home-hero-mobile-description md:hidden">{mobileDescription}</p>
              <div className="home-hero-actions flex flex-wrap items-center gap-x-4 gap-y-2.5 text-sm sm:gap-3 sm:text-base md:mt-7">
                <Button href={quoteHref}>
                  <span className="md:hidden">{mobileQuoteLabel}</span>
                  <span className="hidden md:inline">Schedule a Visit</span>
                  <ArrowDown aria-hidden="true" className="size-4 md:hidden" />
                  <ArrowUpRight aria-hidden="true" className="hidden size-4 md:block" />
                </Button>
                <a href={workHref ?? "#services"} className="inline-flex min-h-12 items-center justify-center gap-1.5 font-semibold text-white underline underline-offset-4 md:hidden">
                  {mobileWorkLabel} <ArrowDown aria-hidden="true" className="size-4" />
                </a>
                <span className="hidden md:contents">
                  <Button href={workHref ?? "#services"} variant="secondary">
                    {workHref ? "See Our Work" : "Explore Services"} <ArrowDown aria-hidden="true" className="size-4" />
                  </Button>
                </span>
              </div>
            </div>
          </div>
          <CredentialBar {...site} reviewsHref={reviewsHref} />
        </Container>
      </section>
    );
  }

  return (
    <section aria-labelledby="hero-title" className={servicePresentation ? "hero-surface service-hero" : "hero-surface py-10 md:py-16"}>
      {breadcrumb}
      <Container className={servicePresentation ? "service-hero-grid" : `grid items-center gap-10 lg:gap-16 ${image.isPlaceholder ? "" : "lg:grid-cols-2"}`}>
        <div className={image.isPlaceholder ? "max-w-3xl" : undefined}>
          <p className={servicePresentation ? "sr-only" : "mb-4 text-sm font-semibold uppercase tracking-widest text-accent"}>{eyebrow}</p>
          <h1 id="hero-title" className={servicePresentation ? "service-title text-balance font-heading font-semibold" : "text-balance font-heading text-4xl font-semibold leading-tight sm:text-5xl xl:text-6xl"}>{title}</h1>
          <p className={servicePresentation ? "service-hero-intro text-copy" : "mt-6 max-w-lg text-lg leading-relaxed text-copy"}>{description}</p>
          <div className={servicePresentation ? "service-hero-actions" : "mt-8 flex flex-wrap gap-3"}>
            {servicePresentation ? <ServiceJumpLink href={quoteHref} targetId="quote" className="button-primary inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 font-semibold">Schedule a Visit</ServiceJumpLink> : <Button href={quoteHref}>Schedule a Visit</Button>}
            {workHref && <span className={servicePresentation ? "service-hero-secondary" : "contents"}><Button href={workHref} variant="secondary">See Our Work</Button></span>}
            {isConfirmed(site.phone) && (
              <span className={servicePresentation ? "service-hero-secondary" : "contents"}><Button href={`tel:${site.phone}`} variant="secondary">
                <Phone aria-hidden="true" className="size-4" /> Call Us
              </Button></span>
            )}
          </div>
          <BusinessCredentials {...site} className={servicePresentation ? "service-hero-credentials text-copy" : "mt-4 text-copy"} />
          <ul className={"flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-copy " + (servicePresentation ? "mt-4 service-hero-secondary" : "mt-7")} aria-label="What you can expect">
            {trustKeys.filter(key => site.trust[key]).map(key => (
              <li key={key} className="flex items-center gap-1.5">
                <Check aria-hidden="true" className="size-4 shrink-0 text-accent" />
                {site.trustText[key]}
              </li>
            ))}
          </ul>
        </div>
        {!image.isPlaceholder && <figure className={servicePresentation ? "service-hero-photo relative overflow-hidden rounded-2xl bg-panel" : "relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-panel ring-1 ring-line"}>
          <Image
            src={image.src}
            alt={image.alt}
            {...(imageSize ?? { fill: true })}
            priority
            unoptimized
            data-tone={image.tone}
            className={`project-photo object-cover${imageSize ? " h-full w-full" : ""}`}
          />
          {imageCaption && <figcaption className="absolute bottom-3 right-3 rounded bg-navy/90 px-3 py-1 text-sm text-white">{imageCaption}</figcaption>}
        </figure>}
      </Container>
    </section>
  );
}
