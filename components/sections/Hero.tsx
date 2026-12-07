import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, MapPin, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { readSite } from "@/lib/cms/public";
import { isConfirmed } from "@/data/site";
import type { Service } from "@/data/services";
import BusinessCredentials, { CredentialCards } from "./BusinessCredentials";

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
      <>
        <section aria-labelledby="hero-title" className="home-hero hero-surface">
          <Container>
            <div className="max-w-xl pb-5 pt-8 sm:py-12 lg:w-[44%] lg:py-14">
              <p className="mb-4 flex items-center gap-2 text-sm font-medium text-accent">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                {eyebrow}
              </p>
              <h1 id="hero-title" className="home-hero-title font-heading font-bold">{title}</h1>
              <p className="mt-4 max-w-md leading-relaxed text-copy sm:mt-5 sm:text-lg">{description}</p>
              <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3">
                <Button href={quoteHref}>Schedule a Visit <ArrowUpRight aria-hidden="true" className="size-4" /></Button>
                <Button href={workHref ?? "#services"} variant="secondary">
                  {workHref ? "See Our Work" : "Explore Services"} <ArrowDown aria-hidden="true" className="size-4" />
                </Button>
              </div>
            </div>
          </Container>
          <div className="home-hero-photo">
            <Image src={image.src} alt={image.alt} fill priority unoptimized sizes="(min-width: 1024px) 67vw, 100vw" className="object-cover" />
          </div>
        </section>
        <CredentialCards {...site} />
      </>
    );
  }

  return (
    <section aria-labelledby="hero-title" className="hero-surface py-12 md:py-16 lg:py-20">
      <Container className={`grid items-center gap-10 lg:gap-16 ${image.isPlaceholder ? "" : "lg:grid-cols-2"}`}>
        <div className={image.isPlaceholder ? "max-w-3xl" : undefined}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
          <h1 id="hero-title" className="text-balance font-heading text-4xl font-semibold leading-tight sm:text-5xl xl:text-6xl">{title}</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={quoteHref}>Schedule a Visit</Button>
            {workHref && <Button href={workHref} variant="secondary">See Our Work</Button>}
            {isConfirmed(site.phone) && (
              <Button href={`tel:${site.phone}`} variant="secondary">
                <Phone aria-hidden="true" className="size-4" /> Call Us
              </Button>
            )}
          </div>
          <BusinessCredentials {...site} className="mt-4 text-white/85" />
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-white/85" aria-label="What you can expect">
            {trustKeys.filter(key => site.trust[key]).map(key => (
              <li key={key} className="flex items-center gap-1.5">
                <Check aria-hidden="true" className="size-4 shrink-0 text-accent" />
                {site.trustText[key]}
              </li>
            ))}
          </ul>
        </div>
        {!image.isPlaceholder && <figure className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-canvas ring-1 ring-white/15">
          <Image
            src={image.src}
            alt={image.alt}
            {...(imageSize ?? { fill: true })}
            priority
            unoptimized
            data-tone={image.tone}
            className={`project-photo object-cover${imageSize ? " h-full w-full" : ""}`}
          />
          {imageCaption && <figcaption className="absolute bottom-3 right-3 rounded bg-canvas/85 px-3 py-1 text-sm text-white">{imageCaption}</figcaption>}
        </figure>}
      </Container>
    </section>
  );
}
