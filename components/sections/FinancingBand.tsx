import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FinancingBand({ title, steps, disclosure, linkLabel }: { title: string; steps: string[]; disclosure: string; linkLabel: string }) {
  return (
    <section aria-label={title} className="bg-canvas py-10 md:py-16">
      <Container>
        <SectionHeading title={title} />
        <ol className="grid gap-3 md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => (
            <li key={`${step}-${index}`} className="flex items-center gap-3 rounded-xl border border-line bg-tint p-4 font-semibold text-ink">
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-panel text-sm text-accent">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href="/financing" variant="secondary">{linkLabel}</Button>
          <p className="text-sm text-muted">{disclosure}</p>
        </div>
      </Container>
    </section>
  );
}
