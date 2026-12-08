import Button from "@/components/ui/Button";
import QuoteForm from "@/components/forms/QuoteForm";
import Container from "@/components/ui/Container";

const nextSteps = [
  "Send your project details.",
  "We review your request.",
  "We contact you to discuss the next step.",
];

export default function HomeQuoteSection({ id, title, description, nextTitle }: { id: string; title: string; description?: string; nextTitle: string }) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`home-quote-section scroll-mt-24 py-9 md:py-16 ${id === "quote" ? "bg-tint" : "bg-canvas"}`}>
      <Container className="grid items-start gap-5 md:gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 id={headingId} className="text-pretty font-heading text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">{title}</h2>
          {description && <p className="mt-3 max-w-lg text-base leading-relaxed text-copy md:mt-4 md:text-lg">{description}</p>}
          <h3 className="mt-6 hidden font-semibold text-ink md:block">{nextTitle}</h3>
          <ol className="mt-3 hidden list-decimal space-y-2 pl-5 text-copy marker:font-semibold marker:text-accent md:block">
            {nextSteps.map(step => <li key={step}>{step}</li>)}
          </ol>
          {id === "quote" && <p className="mt-2 text-base leading-relaxed text-copy md:hidden">{nextSteps[2]}</p>}
        </div>
        {id !== "quote" && <div className="md:hidden"><Button href="#quote">Go to the Quote Form</Button></div>}
        <div className={`${id === "quote" ? "" : "hidden md:block "}home-quote-card rounded-2xl border border-line bg-panel p-4 md:p-8`}>
          <QuoteForm sourcePage="/" />
        </div>
      </Container>
    </section>
  );
}
