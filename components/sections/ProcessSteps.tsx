import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServiceStep } from "@/data/services";

/** Displays the supplied project steps in order. */
export default function ProcessSteps({ title, steps, home = false, servicePresentation = false }: { title: string; steps: readonly ServiceStep[]; home?: boolean; servicePresentation?: boolean }) {
  return (
    <section aria-label={title} className={servicePresentation ? "service-section contrast-block bg-navy" : "contrast-block bg-navy py-10 md:py-16"}>
      <Container>
        <SectionHeading title={title} />
        <ol className={servicePresentation ? "service-process-grid" : `grid ${home ? "gap-4 md:grid-cols-4 md:gap-7" : "gap-7 sm:grid-cols-2 lg:grid-cols-4"}`}>
          {steps.map((step, index) => (
            <li key={step.title} className={servicePresentation ? "service-process-step" : home ? "grid grid-cols-[44px_minmax(0,1fr)] border-t border-line pt-4 md:block md:pt-5" : "border-t border-line pt-5"}>
              {home ? (
                <span aria-hidden="true" className="row-span-2 block text-xl font-semibold leading-none tabular-nums text-accent md:mb-3 md:text-3xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
              ) : (
                <span aria-hidden="true" className="service-process-number mb-4 inline-flex size-9 items-center justify-center rounded-full border border-accent/40 font-semibold text-accent">{index + 1}</span>
              )}
              <h3 className={`font-heading font-semibold leading-tight text-ink ${home ? "col-start-2 text-lg md:text-2xl" : "text-2xl"}`}>{step.title}</h3>
              <p className={home ? "col-start-2 mt-1.5 leading-relaxed text-copy md:mt-2" : "mt-2 text-copy"}>{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
