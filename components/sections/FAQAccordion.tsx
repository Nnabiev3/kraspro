import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Faq } from "@/data/services";

/** Uses native disclosure controls so the questions work without JavaScript. */
export default function FAQAccordion({ title, faqs, home = false }: { title: string; faqs: readonly Faq[]; home?: boolean }) {
  if (!faqs.length) return null;
  return (
    <section aria-label={title} className={`py-10 md:py-16 ${home ? "bg-tint" : "bg-canvas"}`}>
      <Container>
        <SectionHeading title={title} />
        <div className={home ? "grid items-start gap-3 lg:grid-cols-2" : "max-w-3xl divide-y divide-line border-y border-line"}>
          {faqs.map(faq => (
            <details key={faq.question} className={`group open:bg-panel ${home ? "rounded-xl border border-line bg-panel" : ""}`}>
              <summary className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-lg font-semibold text-ink transition-colors hover:bg-wash [&::-webkit-details-marker]:hidden ${home ? "rounded-[inherit] sm:px-6" : ""}`}>
                {faq.question}
                <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-accent group-open:rotate-180 motion-safe:transition-transform" />
              </summary>
              <p className={`px-4 pb-5 text-copy ${home ? "sm:px-6" : ""}`}>{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
