import { formatPhoneDisplay, phoneHref } from "@/lib/phone";
import { ArrowUpRight, Phone } from "lucide-react";
import { readGeneral, readHeader } from "@/lib/cms/public";
import QuoteLink from "./QuoteLink";
import MobileActionBar from "./MobileActionBar";

export default async function StickyMobileCTA() {
  const [general, header] = await Promise.all([readGeneral(), readHeader()]);
  const phone = header.showPhone && general.phone;
  if (!phone && !header.mobileQuote) return null;
  return (
    <MobileActionBar>
      {phone && <a className="site-mobile-call flex min-h-11 flex-1 items-center justify-center rounded-full border border-control px-2 text-center font-semibold text-ink" href={phoneHref(phone)} aria-label={`Call ${formatPhoneDisplay(phone)}`}><Phone aria-hidden="true" className="site-mobile-call-icon hidden size-4 shrink-0" />Call</a>}
      {header.mobileQuote && <QuoteLink closestHomeForm className="site-mobile-quote button-primary flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-2 text-center font-semibold transition-colors" href={header.quote.href}>
        <span>{header.mobileQuote}</span> <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
      </QuoteLink>}
    </MobileActionBar>
  );
}
