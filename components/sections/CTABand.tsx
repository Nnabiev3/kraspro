import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { readGeneral } from "@/lib/cms/public";
import { isConfirmed } from "@/data/site";

/** Prompts the visitor to get a quote and can also host an inline form. */
export default async function CTABand({ title, description, children, home = false }: { title: string; description: string; children?: ReactNode; home?: boolean }) {
  const { phone, email } = await readGeneral();
  const content = (
    <>
      <div>
        <h2 id="quote-title" className="font-heading text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-lg text-lg">{description}</p>
        {(isConfirmed(phone) || isConfirmed(email)) && (
          <address className="mt-5 flex flex-wrap gap-x-6 gap-y-2 not-italic">
            {isConfirmed(phone) && <a className="underline underline-offset-4" href={`tel:${phone}`}>{phone}</a>}
            {isConfirmed(email) && <a className="break-all underline underline-offset-4" href={`mailto:${email}`}>{email}</a>}
          </address>
        )}
      </div>
      {children ? (
        <div className="light-surface rounded-2xl border border-line bg-panel p-6 text-copy">{children}</div>
      ) : (
        <div className="md:justify-self-end">
          <Button href="/contact">Schedule a Visit</Button>
        </div>
      )}
    </>
  );
  const grid = "grid gap-8 md:grid-cols-2";

  if (home) {
    return (
      <div className="bg-canvas pb-10 md:pb-16">
        <section aria-labelledby="quote-title" className="contrast-block bg-navy py-10 md:py-16">
          <Container className={`${grid} items-center`}>{content}</Container>
        </section>
      </div>
    );
  }

  return (
    <Container className="pb-10 md:pb-16">
      <section aria-labelledby="quote-title" className={`contrast-block ${grid} items-start rounded-3xl bg-navy px-6 py-10 md:px-12 md:py-16`}>
        {content}
      </section>
    </Container>
  );
}
