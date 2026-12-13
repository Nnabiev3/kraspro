import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FinancingBand({ title, steps, disclosure, linkLabel }: { title: string; steps: string[]; disclosure: string; linkLabel: string }) {
  return (
    <section aria-label={title} className="bg-canvas py-10 md:py-16">
      <Container>
        <SectionHeading title={title} />
        <ol className="home-financing-steps grid md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => (
            <li key={`${step}-${index}`} className="relative flex min-h-12 items-center gap-3 font-semibold text-ink md:rounded-xl md:border md:border-line md:bg-tint md:p-4">
              <span aria-hidden="true" className="relative grid size-8 shrink-0 place-items-center rounded-full bg-panel text-sm text-accent max-md:border max-md:border-line">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <div className="home-section-cta mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href="/financing" variant="secondary">{linkLabel}</Button>
          <p className="text-sm text-muted">{disclosure}</p>
        </div>
      </Container>
    </section>
  );
}
