import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Service } from "@/data/services";

type ServiceGridProps = {
  services: readonly Service[];
  title: string;
};

/** Shows the service directory. */
export default function ServiceGrid({ services, title }: ServiceGridProps) {
  const featuredImage = services.find(service => !service.heroImage.isPlaceholder)?.heroImage;
  return (
    <section id="services" aria-label={title} className="scroll-mt-24 bg-canvas py-14 md:py-24">
      <Container className="grid items-start gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading title={title} />
          {featuredImage && <div className="relative hidden aspect-[5/4] overflow-hidden rounded-2xl bg-panel lg:block">
            <Image
              src={featuredImage.src}
              alt={featuredImage.alt}
              fill
              unoptimized
              data-tone={featuredImage.tone}
              className="project-photo object-cover"
            />
          </div>}
        </div>
        <ul className="-mt-7 divide-y divide-line border-y border-line lg:mt-0">
          {services.map(service => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`} className="group flex items-center justify-between gap-4 px-2 py-4 transition-colors hover:bg-wash focus-visible:outline-offset-[-3px] sm:px-4">
                <div>
                  <h3 className="font-heading text-xl font-semibold leading-snug text-white sm:text-2xl">{service.navLabel}</h3>
                  <p className="mt-1 text-copy">{service.heroSubhead}</p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-accent/30 text-accent transition-colors group-hover:bg-action group-hover:text-white group-focus-visible:bg-action group-focus-visible:text-white">
                  <ArrowUpRight aria-hidden="true" className="size-5 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </span>
              </Link>
              {["power-washing", "basement-remodeling", "kitchen-remodeling", "bathroom-remodeling", "christmas-light-installation"].includes(service.slug) && (
                <Link href={`/services/${service.slug}#service-cities`} className="mx-2 mb-4 inline-block text-sm font-semibold text-accent underline underline-offset-4 sm:mx-4">Find {service.navLabel} in your city</Link>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
