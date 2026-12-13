import { ArrowUpRight, BadgeCheck, FileText, ShieldCheck, Star } from "lucide-react";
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

type BarProps = BusinessCredentialsProps & { trust: TrustFlags; trustText: TrustText; reviewsHref?: string };

const itemStyle = "flex h-full min-h-12 items-center justify-start gap-2.5 px-3 py-2.5 text-xs font-semibold leading-tight sm:px-5 sm:text-sm md:min-h-16 md:justify-center md:text-base";

export function CredentialBar(props: BarProps) {
  const { rating, license } = confirmedCredentials(props);
  const { trust, trustText, googleProfileUrl, reviewsHref } = props;
  const items = [
    { key: "license", label: trust.licensed && license && `MHIC #${license}`, Icon: BadgeCheck },
    { key: "rating", label: rating && `${rating} on Google`, Icon: Star, href: googleProfileUrl },
    { key: "insurance", label: trust.insured && trustText.insured, Icon: ShieldCheck },
    { key: "quotes", label: trust.itemizedQuotes && trustText.itemizedQuotes, Icon: FileText },
  ].filter(item => item.label);
  if (!items.length) return null;

  return (
    <ul aria-label="KrasPro credentials and commitments" className="credential-bar light-surface mt-4 grid grid-cols-2 overflow-hidden rounded-2xl bg-panel text-ink shadow-lg md:flex">
      {items.map(({ key, Icon, label, href }) => {
        const content = <>
          <Icon aria-hidden="true" strokeWidth={1.6} className="size-[1.125rem] shrink-0 text-accent sm:size-5" />
          <span>{label}</span>
        </>;
        return <li key={key} data-credential={key} className="min-w-0 flex-1">
          {href ? (
            <>
              {reviewsHref && <a href={reviewsHref} className={`md:hidden ${itemStyle}`}>{content}</a>}
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${rating} on Google, out of 5`}
                 className={`transition-colors hover:bg-wash focus-visible:outline-offset-[-4px] ${itemStyle} ${reviewsHref ? "max-md:hidden" : ""}`}>
                {content}<ArrowUpRight aria-hidden="true" className="hidden size-4 shrink-0 text-accent sm:block" />
              </a>
            </>
          ) : <div className={itemStyle}>{content}</div>}
        </li>;
      })}
    </ul>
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
          aria-label={`${rating} on Google, out of 5`}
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
