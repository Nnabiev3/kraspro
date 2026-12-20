import { formatPhoneDisplay, phoneHref } from "@/lib/phone";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { isConfirmed } from "@/data/site";
import { publicCityHubHref } from "@/data/geo";
import { readFooter, readHome, readSite } from "@/lib/cms/public";
import Container from "@/components/ui/Container";
import QuoteLink from "./QuoteLink";

const footerLink = "inline-flex min-h-11 items-center rounded py-0.5 leading-5 underline-offset-4 hover:text-ink hover:underline";
const actionLink = `${footerLink} gap-1.5 font-semibold text-accent`;
const contactLink = actionLink;

export default async function Footer() {
  const [site, footer, home] = await Promise.all([readSite(), readFooter(), readHome()]);
  return (
    <footer className="site-footer contrast-block bg-navy py-10 md:py-16">
      <Container className="site-footer-inner">
        <div className="site-footer-grid grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-10 lg:grid-cols-[1.3fr_1fr_0.9fr]">
          <div className="site-footer-brand-group col-span-2 lg:col-span-1">
            <Link href="/" aria-label={`${site.name} Home`} className="site-footer-brand inline-flex min-h-11 items-center gap-2 text-ink">
              <Image src={site.logo} alt="" width={58} height={49} unoptimized className="site-logo site-logo--light h-auto max-h-14 w-auto max-w-40" />
              <span className="font-heading text-lg font-bold leading-tight">{site.name}</span>
            </Link>
            <p className="site-footer-description mt-4 max-w-sm text-copy">
              {footer.description.replaceAll("{location}", () => site.location)}
            </p>
            {isConfirmed(site.licenseNumber) && (
              <p className="footer-credentials mt-2 text-sm text-copy">Licensed &amp; insured in Maryland · MHIC #{site.licenseNumber}</p>
            )}
            {footer.showContacts && <address className="site-footer-contact mt-3 not-italic">
              <div className="site-footer-actions flex flex-col items-start md:flex-row md:flex-wrap md:items-center md:gap-x-5">
                {isConfirmed(site.phone) && (
                  <a className={`${contactLink} site-footer-call`} href={phoneHref(site.phone)}><Phone aria-hidden="true" className="site-footer-phone-icon hidden size-4 shrink-0" /><span>Call<span className="hidden md:inline">{" "}{formatPhoneDisplay(site.phone)}</span></span><ArrowRight aria-hidden="true" className="size-4 shrink-0" /></a>
                )}
                {footer.quote.label && <QuoteLink className={`${contactLink} site-footer-quote`} href={publicCityHubHref(footer.quote.href)}>{footer.quote.label}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></QuoteLink>}
              </div>
              {isConfirmed(site.email) && <a className={`${footerLink} break-all text-copy`} href={`mailto:${site.email}`}>{site.email}</a>}
              {isConfirmed(site.streetAddress) && <p className="text-sm text-copy">{site.streetAddress}</p>}
              {isConfirmed(site.hours) && <p className="text-sm text-copy">{site.hours}</p>}
            </address>}
            {home.homeBadges.length > 0 && <ul aria-label={home.badgesTitle} className="site-footer-badges mt-4 flex flex-wrap items-center gap-4 md:grid md:max-w-72 md:grid-cols-2 md:gap-3">
              {home.homeBadges.map(({ src, alt }, index) => (
                <li key={`${src}-${index}`} className="h-12 min-w-0 md:relative md:h-[72px]">
                  <Image src={src} alt={alt} width={160} height={96} unoptimized className="h-full w-auto max-w-[10rem] object-contain object-left md:absolute md:inset-0 md:w-full md:max-w-none" />
                </li>
              ))}
            </ul>}
            {site.sameAs.length > 0 && <ul className="mt-3 flex flex-wrap gap-x-4">
              {site.sameAs.map((href, index) => <li key={index}><a href={href} className={footerLink}>{new URL(href).hostname.replace(/^www\./, "")}</a></li>)}
            </ul>}
          </div>
          <nav aria-labelledby="footer-services" className="min-w-0">
            <h2 id="footer-services" className="font-heading text-xl font-semibold">{footer.servicesTitle}</h2>
            <ul className="mt-3 grid gap-1 text-copy">
              {footer.serviceLinks.map(({ href, label }, index) => (
                <li key={index}><Link className={footerLink} href={publicCityHubHref(href)}>{label}</Link></li>
              ))}
              {footer.allServices.label && <li><Link className={`${actionLink} site-footer-all-services`} href={publicCityHubHref(footer.allServices.href)}>{footer.allServices.label}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></Link></li>}
            </ul>
          </nav>
          <nav aria-labelledby="footer-company" className="min-w-0">
            <h2 id="footer-company" className="font-heading text-xl font-semibold">{footer.companyTitle}</h2>
            <ul className="mt-3 grid gap-1 text-copy">
              {footer.companyLinks.map(({ href, label }, index) => (
                <li key={index}><Link className={footerLink} href={publicCityHubHref(href)}>{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="site-footer-legal mt-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/20 pt-4 text-sm text-muted sm:mt-12">
          <p>
            © 2008–{new Date().getFullYear()} {site.name}
            {isConfirmed(site.epaCertification) && ` · ${site.epaCertification}`}
          </p>
          {footer.privacy.label && <Link className={footerLink} href={publicCityHubHref(footer.privacy.href)}>{footer.privacy.label}</Link>}
        </div>
      </Container>
    </footer>
  );
}
