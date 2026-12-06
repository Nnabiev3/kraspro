import { isConfirmed } from "@/data/site";
import { isGoogleRating, safeWebUrl } from "@/lib/cms/fields";

type BusinessCredentialsProps = {
  licenseNumber: string;
  googleRating: string;
  googleProfileUrl: string;
  className?: string;
};

export default function BusinessCredentials({ licenseNumber, googleRating, googleProfileUrl, className }: BusinessCredentialsProps) {
  const rating = isGoogleRating(googleRating) && safeWebUrl(googleProfileUrl)
    ? Number(googleRating).toFixed(1)
    : "";
  const license = isConfirmed(licenseNumber.trim()) ? licenseNumber.trim() : "";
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
