import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServiceStep } from "@/data/services";

/** Displays the supplied project steps in order. */
export default function ProcessSteps({ title, steps, home = false, children }: { title: string; steps: readonly ServiceStep[]; home?: boolean; children?: ReactNode }) {
  return (
    <section aria-label={title} className="contrast-block bg-navy py-10 md:py-16">
      <Container>
        <SectionHeading title={title} />
        <ol className={`grid gap-7 ${home ? "md:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-line pt-5">
              {home ? (
                <span aria-hidden="true" className="mb-3 block text-3xl font-semibold leading-none tabular-nums text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
              ) : (
                <span aria-hidden="true" className="mb-4 inline-flex size-9 items-center justify-center rounded-full border border-accent/40 font-semibold text-accent">{index + 1}</span>
              )}
              <h3 className="font-heading text-2xl font-semibold leading-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-copy">{step.description}</p>
            </li>
          ))}
        </ol>
        {children}
      </Container>
    </section>
  );
}
