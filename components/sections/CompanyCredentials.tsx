import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { isConfirmed } from "@/data/site";
import Container from "@/components/ui/Container";

const licenseLookup = "https://www.labor.maryland.gov/cgi-bin/ElectronicLicensing/OP_search/OP_search.cgi?calling_app=HIC%3A%3AHIC_qselect";
const actionClass = "inline-flex min-h-11 items-center gap-2 rounded font-semibold text-accent underline underline-offset-4";

export default function CompanyCredentials({ licenseNumber }: { licenseNumber: string }) {
  const number = licenseNumber.trim();
  return (
    <section id="licensing-insurance" aria-labelledby="licensing-insurance-heading" className="scroll-mt-24 bg-canvas py-10 md:py-16">
      <Container>
        <div className="rounded-2xl border border-line bg-tint p-5 sm:p-8">
          <h2 id="licensing-insurance-heading" className="font-heading text-2xl font-semibold text-ink md:text-3xl">Licensing &amp; Insurance</h2>
          <div className="mt-4 grid md:mt-6 md:grid-cols-2 md:divide-x md:divide-line">
            <div className="pb-4 md:pb-0 md:pr-8">
              <h3 className="font-heading text-lg font-semibold text-ink">Maryland home improvement license</h3>
              {isConfirmed(number) && <p className="mt-2 text-lg font-semibold tabular-nums text-ink">MHIC #{number}</p>}
              <p className="mt-2 max-w-md text-copy">
                {isConfirmed(number)
                  ? "Search by license number to check the current status in Maryland’s public registry."
                  : "Search by contractor trade name to check the current status in Maryland’s public registry."}
              </p>
              <a href={licenseLookup} className={actionClass}>
                <span>Maryland contractor license lookup</span>
                <ExternalLink size={16} aria-hidden="true" className="shrink-0" />
              </a>
            </div>
            <div className="border-t border-line pt-4 md:border-t-0 md:pl-8 md:pt-0">
              <h3 className="font-heading text-lg font-semibold text-ink">Insurance documentation</h3>
              <p className="mt-2 max-w-md text-copy">Before work begins, ask us about current insurance documentation for your project.</p>
              <Link href="/contact" className={actionClass}>
                <span>Ask about insurance</span>
                <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
