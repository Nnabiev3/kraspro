import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Service } from "@/data/services";

type FeaturedService = Pick<Service, "slug" | "navLabel"> & { description: string; image: Service["heroImage"] };

/** Gives homeowners a direct route to the services highlighted on the homepage. */
export default function FeaturedServices({ services }: { services: readonly FeaturedService[] }) {
  return (
    <section id="services" aria-label="Featured remodeling services" className="scroll-mt-24 bg-tint py-9 md:py-16">
      <Container>
        <SectionHeading title="Explore Our Remodeling Services" />
        <ul className="grid gap-3 md:auto-rows-fr md:grid-cols-3 md:gap-5 lg:gap-6">
          {services.map(({ slug, navLabel, description, image }) => (
            <li key={slug} className="min-w-0">
              <Link href={`/services/${slug}`} className="home-service-card group grid h-full grid-cols-[auto_minmax(0,1fr)] items-stretch overflow-hidden rounded-2xl md:flex md:flex-col md:overflow-visible border border-line bg-panel transition-[border-color,box-shadow] duration-200 hover:border-control hover:shadow-sm">
                {!image.isPlaceholder && (
                  <div className="home-service-photo relative w-[clamp(4rem,20vw,6.5rem)] overflow-hidden bg-panel md:aspect-[4/3] md:w-full md:rounded-t-[15px]">
                    <Image
                      sizes="(max-width: 639px) 100vw, (max-width: 767px) 20vw, 33vw"
                      src={image.src}
                      alt={image.alt}
                      fill
                      unoptimized
                      data-tone={image.tone}
                      className="project-photo object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]"
                    />
                  </div>
                )}
                <div className={`${image.isPlaceholder ? "col-span-2" : "col-start-2"} home-service-copy flex min-w-0 flex-1 items-start justify-between gap-2 p-3.5 md:gap-3 md:p-5`}>
                  <div>
                    <h3 className="font-heading text-base font-semibold leading-tight text-ink group-hover:text-accent md:text-2xl">{navLabel}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-snug text-copy md:mt-2 md:text-base md:leading-relaxed">{description}</p>
                  </div>
                  <ArrowRight aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent md:hidden" />
                  <ArrowUpRight aria-hidden="true" className="mt-0.5 hidden size-5 shrink-0 text-accent md:block" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="home-section-cta mt-7 flex justify-center sm:mt-8">
          <Button href="/services">All Services <ArrowUpRight aria-hidden="true" className="hidden size-4 md:block" /></Button>
        </div>
      </Container>
    </section>
  );
}
