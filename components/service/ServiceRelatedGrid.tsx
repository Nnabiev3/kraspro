import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Service } from "@/data/services";

type Item = { service: Service; href: string; description?: string; cityHref?: string };

export default function ServiceRelatedGrid({ title, items, directoryAnchor = false }: { title: string; items: readonly Item[]; directoryAnchor?: boolean }) {
  if (!items.length) return null;
  return <section id={directoryAnchor ? "services" : undefined} aria-label={title} className="service-section bg-tint">
    <Container>
      <SectionHeading title={title} />
      <ul className="service-related-grid">
        {items.map(({ service, href, description, cityHref }) => <li key={href} className="min-w-0 overflow-hidden rounded-xl border border-line bg-panel">
          <Link href={href} className="block h-full focus-visible:outline-offset-[-3px]">
            {!service.heroImage.isPlaceholder && <div className="relative aspect-[16/10] bg-tint">
              <Image src={service.heroImage.src} alt={service.heroImage.alt} fill unoptimized data-tone={service.heroImage.tone} className="project-photo object-cover" />
            </div>}
            <div className="flex items-start gap-3 p-4">
              <div className="min-w-0 flex-1"><h3 className="font-heading text-lg font-semibold leading-snug text-ink">{service.navLabel}</h3>
                {description && <p className="mt-1 line-clamp-1 text-copy">{description}</p>}</div>
              <ChevronRight className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            </div>
          </Link>
          {cityHref && <Link href={cityHref} className="mx-4 mb-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">Find {service.navLabel} in your city</Link>}
        </li>)}
      </ul>
    </Container>
  </section>;
}
