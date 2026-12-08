import Image from "next/image";
import Container from "@/components/ui/Container";
import { isConfirmed } from "@/data/site";

type CredentialsProps = {
  since: string;
  licenseNumber: string;
  insurance: string;
  insuranceAmountConfirmed: boolean;
  financingLabel: string;
};

export default function HomeCredentials({ since, licenseNumber, insurance, insuranceAmountConfirmed, financingLabel }: CredentialsProps) {
  const credentials = [
    { key: "since", text: since },
    { key: "license", text: isConfirmed(licenseNumber) ? `MHIC #${licenseNumber}` : "" },
    { key: "insurance", text: process.env.NODE_ENV === "development" || insuranceAmountConfirmed === true ? insurance : "" },
    { key: "financing", text: financingLabel },
  ].filter(({ text }) => text);

  return (
    <section aria-label="Company credentials" className="bg-canvas py-6 md:py-8">
      <Container>
        <ul className="grid grid-cols-2 gap-3 md:flex">
          {credentials.map(({ key, text }) => (
            <li key={key} className="grid min-h-16 min-w-0 flex-1 place-items-center rounded-xl border border-line px-3 py-3 text-center text-sm font-semibold text-ink sm:text-base">
              {text}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function HomeBadges({ title, badges }: { title: string; badges: { src: string; alt: string }[] }) {
  if (!badges.length) return null;

  return (
    <section aria-label={title} className="bg-tint py-10 md:py-16">
      <Container className="grid items-center gap-6 md:grid-cols-2">
        <h2 className="text-pretty font-heading text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">{title}</h2>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-4 md:justify-end md:gap-x-8">
          {badges.map(({ src, alt }, index) => (
            <li key={`${src}-${index}`} className="relative h-16 w-[8.5rem] md:h-20 md:w-44">
              <Image src={src} alt={alt} fill unoptimized className="object-contain object-left md:object-center" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
