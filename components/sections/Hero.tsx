import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, MapPin, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { readSite } from "@/lib/cms/public";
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
};

const trustKeys = ["licensed", "insured", "itemizedQuotes", "noCommissionSales"] as const;

/** Introduces the page and its quote action, with a phone link when configured. */
export default async function Hero({ eyebrow, title, description, image, imageSize, imageCaption, home = false, workHref, quoteHref = "/contact" }: HeroProps) {
  const site = await readSite();
  if (home) {
    return (
      <section aria-labelledby="hero-title" className="home-hero contrast-block relative flex flex-col overflow-hidden bg-navy">
        <div className="home-hero-photo absolute inset-0 -z-10">
          <Image src={image.src} alt={image.alt} fill priority unoptimized sizes="100vw" className="object-cover" />
        </div>
        <Container className="flex flex-1 flex-col">
          <div className="flex flex-1 items-start pb-16 pt-6 md:items-center md:py-8">
            <div className="w-full max-w-[31rem] md:max-w-[50%]">
              <p className="mb-4 flex items-center gap-2 text-sm font-medium text-copy">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                {eyebrow}
              </p>
              <h1 id="hero-title" className="home-hero-title font-heading font-bold text-white">{title}</h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-copy sm:mt-5 sm:text-lg">{description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-sm sm:mt-7 sm:gap-3 sm:text-base">
                <Button href={quoteHref}>Schedule a Visit <ArrowUpRight aria-hidden="true" className="size-4" /></Button>
                <a href={workHref ?? "#services"} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-white underline underline-offset-4 md:hidden">
                  {workHref ? "See Our Work" : "Explore Services"} <ArrowDown aria-hidden="true" className="size-4" />
                </a>
                <span className="hidden md:contents">
                  <Button href={workHref ?? "#services"} variant="secondary">
                  {workHref ? "See Our Work" : "Explore Services"} <ArrowDown aria-hidden="true" className="size-4" />
                  </Button>
                </span>
              </div>
            </div>
          </div>
          <CredentialBar {...site} />
        </Container>
      </section>
    );
  }

  return (
    <section aria-labelledby="hero-title" className="hero-surface py-10 md:py-16">
      <Container className={`grid items-center gap-10 lg:gap-16 ${image.isPlaceholder ? "" : "lg:grid-cols-2"}`}>
        <div className={image.isPlaceholder ? "max-w-3xl" : undefined}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
          <h1 id="hero-title" className="text-balance font-heading text-4xl font-semibold leading-tight sm:text-5xl xl:text-6xl">{title}</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-copy">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={quoteHref}>Schedule a Visit</Button>
            {workHref && <Button href={workHref} variant="secondary">See Our Work</Button>}
            {isConfirmed(site.phone) && (
              <Button href={`tel:${site.phone}`} variant="secondary">
                <Phone aria-hidden="true" className="size-4" /> Call Us
              </Button>
            )}
          </div>
          <BusinessCredentials {...site} className="mt-4 text-copy" />
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-copy" aria-label="What you can expect">
            {trustKeys.filter(key => site.trust[key]).map(key => (
              <li key={key} className="flex items-center gap-1.5">
                <Check aria-hidden="true" className="size-4 shrink-0 text-accent" />
                {site.trustText[key]}
              </li>
            ))}
          </ul>
        </div>
        {!image.isPlaceholder && <figure className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-panel ring-1 ring-line">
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
