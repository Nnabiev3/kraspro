import { formatPhoneDisplay, phoneHref } from "@/lib/phone";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { readGeneral, readHeader, readServices } from "@/lib/cms/public";
import Container from "@/components/ui/Container";
import HeaderFrame from "./HeaderFrame";
import MobileNav from "./MobileNav";
import QuoteLink from "./QuoteLink";
import ServicesDropdown from "./ServicesDropdown";
import ServiceAreasDropdown from "./ServiceAreasDropdown";
import { publicCityHubHref } from "@/data/geo";
import { isConfirmed } from "@/data/site";

export default async function Header() {
  const [general, header, catalog] = await Promise.all([readGeneral(), readHeader(), readServices()]);
  const services = catalog.map(({ slug, navLabel }) => ({ slug, navLabel }));
  const navigation = header.navigation.map(item => ({ ...item, href: publicCityHubHref(item.href) }));
  const quote = { ...header.quote, href: publicCityHubHref(header.quote.href) };
  const phone = header.showPhone && general.phone;
  const license = isConfirmed(general.licenseNumber);
  const brand = (
    <Link href={publicCityHubHref(header.brandHref)} aria-label={`${general.name} Home`} className="flex min-h-11 shrink-0 items-center gap-1.5">
      <Image src={general.logo} alt={general.logoAlt} unoptimized width={44} height={37} className="site-logo site-logo--dark h-auto max-h-12 w-auto max-w-32 shrink-0" />
      {header.brand && <span className="site-header-wordmark font-heading text-[1.75rem] font-bold leading-none tracking-tight max-[359px]:text-[1.4rem]">{header.brand}</span>}
    </Link>
  );
  return (
    <HeaderFrame>
      <Container className="site-header-inner relative flex min-h-[var(--site-header-content-height)] items-center justify-between gap-2 min-[1301px]:gap-5">
        {brand}
        <nav aria-label="Primary navigation" className="site-header-nav hidden items-center gap-3 whitespace-nowrap text-sm font-semibold text-copy min-[1200px]:flex min-[1301px]:gap-6 min-[1301px]:text-base">
          {navigation.filter(item => header.showHomeOnDesktop || item.href !== "/").map((item, index) => {
            if (item.href === "/services") return <ServicesDropdown key={index} label={item.label} services={services} />;
            if (item.href === "/service-areas") return <ServiceAreasDropdown key={index} variant="desktop" label={item.label} />;
            return <Link className="site-header-link underline-offset-4 hover:text-accent hover:underline" href={item.href} key={index}>{item.label}</Link>;
          })}
        </nav>
        <div className="hidden shrink-0 items-center gap-3 min-[1200px]:flex min-[1301px]:gap-5">
          {(phone || license) && <div className="flex flex-col items-end leading-tight">
            {phone && <a href={phoneHref(phone)} className="whitespace-nowrap font-semibold hover:underline">{formatPhoneDisplay(phone)}</a>}
            {license && <span className="site-header-license whitespace-nowrap text-xs text-copy">MHIC #{general.licenseNumber}</span>}
          </div>}
          {quote.label && <QuoteLink href={quote.href} className="button-primary inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-4 font-semibold transition-colors min-[1301px]:px-5">
            {quote.label}
          </QuoteLink>}
        </div>
        {phone && isConfirmed(phone) && (
          <a
            href={phoneHref(phone)}
            aria-label={`Call ${header.brand || general.name} at ${formatPhoneDisplay(phone)}`}
            className="site-header-call ml-auto inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-wash/20 min-[1200px]:hidden"
          >
            <Phone aria-hidden="true" className="size-[22px]" strokeWidth={1.75} />
          </a>
        )}
        <MobileNav navigation={navigation} quote={{ ...quote, label: header.mobileQuote || quote.label }} services={services}
          brand={brand} phone={phone && isConfirmed(phone) ? phone : undefined} />
      </Container>
    </HeaderFrame>
  );
}
