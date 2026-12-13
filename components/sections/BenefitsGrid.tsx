import { Check, ClipboardList, FileText, Ruler, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Service } from "@/data/services";

/** Lists the benefits or enabled commitments supplied by the page. */
export default function BenefitsGrid({ title, benefits, servicePresentation = false }: { title: string; benefits: readonly Service["benefits"][number][]; servicePresentation?: boolean }) {
  if (!benefits.length) return null;
  return (
    <section aria-label={title} className={servicePresentation ? "service-section bg-tint" : "bg-tint py-10 md:py-16"}>
      <Container>
        <SectionHeading title={title} />
        <ul className={servicePresentation ? "service-check-grid" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}>
          {benefits.map((benefit, index) => {
            const Icon = servicePresentation ? [Ruler, ClipboardList, ShieldCheck, FileText][index % 4] : Check;
            return (
            <li key={benefit.title} className={servicePresentation ? "service-check rounded-xl border border-line bg-panel" : "rounded-2xl border border-line bg-panel p-6 shadow-sm transition duration-200 hover:shadow-md motion-safe:hover:-translate-y-1"}>
              <span className={servicePresentation ? "service-check-icon grid place-items-center text-accent" : "mb-4 grid size-10 place-items-center rounded-full bg-wash text-accent"}>
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="font-heading text-xl font-semibold text-ink">{benefit.title}</h3>
              <p className="mt-3 text-copy">{benefit.description}</p>
            </li>
          ); })}
        </ul>
      </Container>
    </section>
  );
}
