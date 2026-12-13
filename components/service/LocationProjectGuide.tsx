import ProcessSteps from "@/components/sections/ProcessSteps";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export type GuideProps = {
  city: string;
  examples: readonly { title: string; description: string }[];
};

type GuideDetails = {
  service: string;
  processTitle: string;
  steps: readonly { title: string; description: string }[];
  exampleDisclosure: string;
};

export default function LocationProjectGuide({ city, examples, guide }: GuideProps & { guide: GuideDetails }) {
  return <>
    <ProcessSteps title={guide.processTitle} steps={guide.steps} servicePresentation />
    <section className="service-section bg-tint">
      <Container>
        <SectionHeading title={`${guide.service} Examples for ${city} Homes`} description={guide.exampleDisclosure} />
        <div className="grid gap-4 sm:grid-cols-2">
          {examples.map(({ title, description }) => <article key={title} className="rounded-xl border border-line bg-panel p-6">
            <h3 className="text-xl font-semibold text-ink">{title}</h3><p className="mt-3 leading-relaxed text-copy">{description}</p>
          </article>)}
        </div>
      </Container>
    </section>
  </>;
}
