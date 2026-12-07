import { ArrowUpRight, BadgeCheck, FileText, ShieldCheck, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import { isConfirmed, type TrustFlags, type TrustText } from "@/data/site";
import { isGoogleRating, safeWebUrl } from "@/lib/cms/fields";

type BusinessCredentialsProps = {
  licenseNumber: string;
  googleRating: string;
  googleProfileUrl: string;
  className?: string;
};

function confirmedCredentials({ licenseNumber, googleRating, googleProfileUrl }: BusinessCredentialsProps) {
  const rating = isGoogleRating(googleRating) && safeWebUrl(googleProfileUrl)
    ? Number(googleRating).toFixed(1)
    : "";
  const license = isConfirmed(licenseNumber.trim()) ? licenseNumber.trim() : "";
  return { rating, license };
}

type CardsProps = BusinessCredentialsProps & { trust: TrustFlags; trustText: TrustText };

const cardStyle = "flex h-full flex-col items-start justify-between gap-2.5 rounded-xl border border-line bg-panel px-4 py-3.5 text-sm font-semibold leading-tight text-white sm:px-5 sm:py-4 sm:text-lg";

export function CredentialCards(props: CardsProps) {
  const { rating, license } = confirmedCredentials(props);
  const { trust, trustText, googleProfileUrl } = props;
  const cards = [
    { key: "license", label: trust.licensed && license && `MHIC #${license}`, Icon: BadgeCheck },
    { key: "rating", label: rating && `${rating} on Google`, Icon: Star, href: googleProfileUrl },
    { key: "insurance", label: trust.insured && trustText.insured, Icon: ShieldCheck },
    { key: "quotes", label: trust.itemizedQuotes && trustText.itemizedQuotes, Icon: FileText },
  ].filter(card => card.label);
  if (!cards.length) return null;

  return (
    <Container className="pt-4 sm:pt-6">
      <ul aria-label="KrasPro credentials and commitments" className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:flex">
        {cards.map(({ key, Icon, label, href }) => {
          const content = <>
            <Icon aria-hidden="true" strokeWidth={1.6} className="size-5 shrink-0 text-accent" />
            <span>{label}</span>
          </>;
          return <li key={key} className="min-w-0 flex-1">
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Rated ${rating} out of 5 on Google`}
                 className={`relative transition-colors hover:border-accent hover:bg-wash ${cardStyle}`}>
                {content}<ArrowUpRight aria-hidden="true" className="absolute right-4 top-4 size-4 text-accent" />
              </a>
            ) : <div className={cardStyle}>{content}</div>}
          </li>;
        })}
      </ul>
    </Container>
  );
}

export default function BusinessCredentials(props: BusinessCredentialsProps) {
  const { rating, license } = confirmedCredentials(props);
  const { googleProfileUrl, className } = props;
  if (!rating && !license) return null;

  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium leading-5 ${className ?? ""}`}>
      {rating && (
        <a
          href={googleProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Rated ${rating} out of 5 on Google`}
          className="inline-flex items-center gap-1.5 whitespace-nowrap underline-offset-4 hover:underline"
        >
          <span aria-hidden="true" className="flex items-center gap-px">
            {Array.from({ length: 5 }, (_, index) => (
              <svg key={index} viewBox="0 0 16 16" className="size-3" fill="currentColor">
                <path d="m8 1 2.1 4.3 4.8.7-3.5 3.4.8 4.8L8 12l-4.2 2.2.8-4.8L1.1 6l4.8-.7L8 1Z" />
              </svg>
            ))}
          </span>
          {rating} on Google
        </a>
      )}
      {license && (
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          {rating && <span aria-hidden="true">·</span>}
          MHIC #{license}
        </span>
      )}
    </p>
  );
}
