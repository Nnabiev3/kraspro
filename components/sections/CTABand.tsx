import { formatPhoneDisplay, phoneHref } from "@/lib/phone";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import BusinessCredentials from "./BusinessCredentials";
import { readSite, readGeneral } from "@/lib/cms/public";
import { isConfirmed } from "@/data/site";

/** Prompts the visitor to get a quote and can also host an inline form. */
export default async function CTABand({ title, description, children, servicePresentation = false }: { title: string; description: string; children?: ReactNode; servicePresentation?: boolean }) {
  const site = servicePresentation ? await readSite() : null;
  const { phone, email } = site ?? await readGeneral();
  const content = (
    <>
      <div>
        <h2 id="quote-title" className="font-heading text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-lg text-lg">{description}</p>
        {(isConfirmed(phone) || isConfirmed(email)) && (
          <address className="mt-5 flex flex-wrap gap-x-6 gap-y-2 not-italic">
            {isConfirmed(phone) && <a className="whitespace-nowrap underline underline-offset-4" href={phoneHref(phone)}>{formatPhoneDisplay(phone)}</a>}
            {isConfirmed(email) && <a className="break-all underline underline-offset-4" href={`mailto:${email}`}>{email}</a>}
          </address>
        )}
        {site && <BusinessCredentials {...site} className="service-quote-credentials mt-5 text-copy" />}
      </div>
      {children ?? (
        <div className="md:justify-self-end">
          <Button href="/contact">Schedule a Visit</Button>
        </div>
      )}
    </>
  );
  if (servicePresentation) return <section aria-labelledby="quote-title" className="service-section service-quote contrast-block bg-navy"><Container className="service-quote-grid">{content}</Container></section>;
  return (
    <Container className="pb-10 md:pb-16">
      <section aria-labelledby="quote-title" className="contrast-block grid items-start gap-8 rounded-3xl bg-navy px-6 py-10 md:grid-cols-2 md:px-12 md:py-16">
        {content}
      </section>
    </Container>
  );
}
