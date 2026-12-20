import { phoneHref } from "@/lib/phone";
import Image from "next/image";
import type { ReactNode } from "react";
import ServiceJumpLink from "@/components/service/ServiceJumpLink";
import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { readSite } from "@/lib/cms/public";
import { homeHero, homeHeroMobilePhoto } from "@/data/home";
import { isConfirmed } from "@/data/site";
import type { Service } from "@/data/services";
import { CredentialBar } from "./BusinessCredentials";

type HeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: Service["heroImage"];
  imageSize?: { width: number; height: number };
  imageNote?: string;
  home?: boolean;
  workHref?: string;
  workLabel?: string;
  quoteHref?: string;
  quoteLabel?: string;
  mobileImage?: string;
  mobileDescription?: string;
  mobileQuoteLabel?: string;
  mobileWorkLabel?: string;
  reviewsHref?: string;
  showCredentials?: boolean;
  servicePresentation?: boolean;
  fullViewport?: boolean;
  breadcrumb?: ReactNode;
};

const mobileHeroMedia = "(width < 768px)";

/** Introduces the page and its quote action, with a phone link when configured. */
export default async function Hero({
  eyebrow, title, description, image, imageSize, imageNote, home = false,
  workHref, workLabel = "See Our Work", quoteHref = "/contact", quoteLabel = "Schedule a Visit",
  mobileImage, mobileDescription, mobileQuoteLabel, mobileWorkLabel, reviewsHref, showCredentials = true,
  servicePresentation = false, fullViewport = servicePresentation, breadcrumb,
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
    <section aria-labelledby="hero-title" className={`page-photo-hero contrast-block relative isolate flex flex-col overflow-hidden bg-navy${fullViewport ? " page-photo-hero--viewport" : ""}`}>
      {!image.isPlaceholder && <figure className="page-photo-hero-backdrop absolute inset-0 -z-10">
        <Image src={image.src} alt={image.alt} {...(imageSize ?? { fill: true })}
          priority unoptimized={!/^\/images\/[\w./-]+\.(?:png|jpe?g|webp|avif)$/i.test(image.src)}
          sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
      </figure>}
      {breadcrumb}
      <Container className="page-photo-hero-main flex flex-1 items-center py-10 sm:py-14 lg:py-16">
        <div className="w-full max-w-[42rem]">
          <p className="page-photo-hero-eyebrow mb-4 flex items-center gap-2 text-sm font-semibold text-accent">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />{eyebrow}
          </p>
          <h1 id="hero-title" className="page-photo-hero-title text-balance font-heading font-bold text-white">{title}</h1>
          <p className="page-photo-hero-description mt-4 max-w-xl text-pretty leading-relaxed text-copy sm:text-lg">{description}</p>
          {imageNote && <p className="mt-3 text-xs leading-relaxed text-copy">{imageNote}</p>}
          <div className="page-photo-hero-actions mt-6 flex flex-wrap gap-3">
            {servicePresentation
              ? <ServiceJumpLink href={quoteHref} targetId="quote" className="button-primary inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 font-semibold">{quoteLabel}<ArrowUpRight aria-hidden="true" className="size-4" /></ServiceJumpLink>
              : <Button href={quoteHref}>{quoteLabel}<ArrowUpRight aria-hidden="true" className="size-4" /></Button>}
            {workHref && <Button href={workHref} variant="secondary">{workLabel}</Button>}
            {isConfirmed(site.phone) && (
              <Button href={phoneHref(site.phone)} variant="secondary">
                <Phone aria-hidden="true" className="size-4" /> Call Us
              </Button>
            )}
          </div>
        </div>
      </Container>
      {showCredentials && <Container className="page-photo-hero-credentials pb-5">
        <CredentialBar {...site} reviewsHref={reviewsHref} />
      </Container>}
    </section>
  );
}
