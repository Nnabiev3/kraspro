import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Minus } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { NavItem } from "@/data/site";

type InfoCard = { title: string; description: string; link?: NavItem };

export default function HomeInfoSection({ title, cards, variant }: { title: string; cards: InfoCard[]; variant: "standard" | "concerns" | "weather" }) {
  if (!cards.length) return null;

  const dark = variant === "concerns";
  const background = dark ? "contrast-block bg-navy" : variant === "weather" ? "bg-tint" : "bg-canvas";
  const columns = variant === "weather" ? "lg:grid-cols-3" : "lg:grid-cols-4";
  const Icon = dark ? Minus : Check;

  return (
    <section aria-label={title} className={`py-9 md:py-16 ${dark ? "hidden md:block " : ""}${background}`}>
      <Container>
        <SectionHeading title={title} />
        {variant === "weather" && (
          <div className="divide-y divide-line border-y border-line md:hidden">
            {cards.map(({ title, description, link }, index) => (
              <details key={`${title}-${index}`} className="group" open={index === 0}>
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-2 text-lg font-semibold leading-tight text-ink [&::-webkit-details-marker]:hidden">
                  {title}
                  <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-accent group-open:rotate-180" />
                </summary>
                <div className="pb-3">
                  <p className="leading-relaxed text-copy">{description}</p>
                  {link && <Link href={link.href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline underline-offset-4">
                    {link.label} <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                  </Link>}
                </div>
              </details>
            ))}
          </div>
        )}
        <ul className={`${variant === "weather" ? "hidden md:grid" : "grid"} divide-y divide-line md:gap-4 md:divide-y-0 md:grid-cols-2 lg:gap-6 ${columns}`}>
          {cards.map(({ title, description, link }, index) => (
            <li key={`${title}-${index}`} className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 py-4 first:pt-0 last:pb-0 md:flex md:flex-col md:rounded-2xl md:border md:border-line md:bg-panel md:p-6 md:first:pt-6 md:last:pb-6">
              {variant !== "weather" && <Icon aria-hidden="true" className="row-span-3 mt-0.5 size-5 shrink-0 text-accent md:mb-3 md:mt-0" />}
              <h3 className={`${variant === "weather" ? "col-span-2" : "col-start-2"} text-lg font-semibold leading-tight text-ink md:text-xl`}>{title}</h3>
              <p className={`${variant === "weather" ? "col-span-2" : "col-start-2"} mt-1.5 leading-relaxed text-copy md:mt-2`}>{description}</p>
              {link && <Link href={link.href} className={`${variant === "weather" ? "col-span-2" : "col-start-2"} inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline md:mt-auto md:min-h-0 md:pt-4`}>
                {link.label} <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
