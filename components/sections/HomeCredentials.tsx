import Image from "next/image";
import { CalendarDays, Clock, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import { isConfirmed } from "@/data/site";
import type { HomeCredentialIcon } from "@/lib/cms/fields";

type CredentialsProps = {
  since: string;
  licenseNumber: string;
  insurance: string;
  insuranceAmountConfirmed: boolean;
  financingLabel: string;
  badgesTitle: string;
  badges: { src: string; alt: string; mobileEpaBadge?: boolean }[];
};

const credentialIcons = { calendar: CalendarDays, clock: Clock, "shield-check": ShieldCheck };

type MobileCredentialsProps = Pick<CredentialsProps, "since" | "insurance" | "badgesTitle" | "badges"> & {
  sinceIcon: HomeCredentialIcon;
  insuranceIcon: HomeCredentialIcon;
};

export function MobileHomeCredentials({ since, sinceIcon, insurance, insuranceIcon, badgesTitle, badges }: MobileCredentialsProps) {
  const epa = badges.find(badge => badge.mobileEpaBadge && badge.src && badge.alt);
  const SinceIcon = credentialIcons[sinceIcon];
  const InsuranceIcon = credentialIcons[insuranceIcon];
  const rows = [
    { key: "since", text: since, icon: <SinceIcon aria-hidden="true" className="size-6 text-accent" /> },
    { key: "insurance", text: insurance, icon: <InsuranceIcon aria-hidden="true" className="size-6 text-accent" /> },
    { key: "epa", text: epa?.alt, icon: epa && <Image src={epa.src} alt={epa.alt} aria-hidden="true" width={40} height={40} unoptimized className="h-10 w-auto max-w-full object-contain" /> },
  ].filter(row => row.text);

  if (!rows.length) return null;

  return (
    <div role="group" aria-labelledby="mobile-credentials-title" className="mt-4 rounded-2xl border border-line bg-panel px-4 md:hidden">
      <h2 id="mobile-credentials-title" className="sr-only">{badgesTitle}</h2>
      <ul className="divide-y divide-line">
        {rows.map(({ key, text, icon }) => (
          <li key={key} className="grid h-14 grid-cols-[44px_minmax(0,1fr)] items-center gap-x-2 text-[0.9375rem] font-semibold leading-tight text-ink">
            <span className="grid place-items-center">{icon}</span>
            <span className="whitespace-nowrap">{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomeCredentials({
  since, licenseNumber, insurance, insuranceAmountConfirmed, financingLabel, badgesTitle, badges,
}: CredentialsProps) {
  const credentials = [
    { key: "since", text: since },
    { key: "license", text: isConfirmed(licenseNumber) ? `MHIC #${licenseNumber}` : "" },
    { key: "insurance", text: process.env.NODE_ENV === "development" || insuranceAmountConfirmed === true ? insurance : "" },
    { key: "financing", text: financingLabel },
  ].filter(({ text }) => text);

  return (
    <section aria-label="Company credentials" className="home-trust hidden bg-canvas md:block">
      {credentials.length > 0 && (
        <div className="md:py-8">
          <Container className="home-trust-inner">
            <ul className="flex gap-3">
              {credentials.map(({ key, text }) => (
                <li key={key} className={`${key === "license" || key === "financing" ? "hidden md:grid" : "grid"} min-h-16 min-w-0 flex-1 place-items-center rounded-xl border border-line px-3 py-3 text-center text-sm font-semibold text-ink md:text-base`}>
                  {text}
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}
      {badges.length > 0 && (
        <div className="max-md:mt-4 md:bg-tint md:py-16">
          <Container className="home-trust-inner md:border-t-2 md:border-accent md:pt-5 md:text-center">
            <h2 className="text-pretty font-heading text-3xl font-semibold leading-tight tracking-tight text-ink max-md:sr-only md:text-4xl">{badgesTitle}</h2>
            <ul className="flex flex-wrap items-center gap-4 md:mx-auto md:mt-6 md:grid md:max-w-md md:grid-cols-2 md:gap-8">
              {badges.map(({ src, alt }, index) => (
                <li key={`${src}-${index}`} className="h-12 min-w-0 md:h-28">
                  <Image src={src} alt={alt} width={160} height={96} unoptimized className="h-full w-auto max-w-[10rem] object-contain md:w-full md:max-w-none" />
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}
    </section>
  );
}
