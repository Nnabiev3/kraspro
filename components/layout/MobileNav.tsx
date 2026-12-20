"use client";

import { formatPhoneDisplay, phoneHref } from "@/lib/phone";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { NavItem } from "@/data/site";
import type { Service } from "@/data/services";
import QuoteLink from "./QuoteLink";
import ServiceAreasDropdown from "./ServiceAreasDropdown";

export default function MobileNav({ navigation, quote, services, brand, phone }: {
  navigation: NavItem[];
  quote: NavItem;
  services: Pick<Service, "slug" | "navLabel">[];
  brand: ReactNode;
  phone?: string;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const tabletCloseButton = useRef<HTMLButtonElement>(null);
  const row = "flex min-h-14 w-full items-center justify-between gap-3 py-1 text-left text-[1.375rem] font-semibold leading-tight";

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1200px)");
    const closeOnDesktop = () => { if (wide.matches) dialog.current?.close(); };
    wide.addEventListener("change", closeOnDesktop);
    return () => wide.removeEventListener("change", closeOnDesktop);
  }, []);

  function show() {
    dialog.current?.showModal();
    setOpen(true);
    const activeCloseButton = window.matchMedia("(min-width: 768px)").matches ? tabletCloseButton : closeButton;
    activeCloseButton.current?.focus({ preventScroll: true });
  }

  function close() {
    dialog.current?.close();
    setOpen(false);
  }

  return (
    <div className="site-mobile-nav shrink-0 min-[1200px]:hidden">
      <button ref={trigger} type="button" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={show}
        className="site-header-menu inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-wash/20">
        <span className="sr-only site-mobile-menu-label">Menu</span> <Menu aria-hidden="true" className="size-6" />
      </button>
      <dialog ref={dialog} id="mobile-menu" aria-label="Navigation"
        className="site-mobile-menu-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-canvas text-ink md:overflow-y-auto"
        onKeyDownCapture={event => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          close();
        }}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}>
        <div className="site-mobile-menu-heading contrast-block flex min-h-[var(--site-header-content-height)] shrink-0 items-center justify-between gap-3 bg-navy px-5 text-ink md:hidden"
          onClick={event => { if ((event.target as Element).closest("a")) close(); }}>
          {brand}
          <button ref={closeButton} type="button" onClick={close} aria-label="Close menu"
            className="site-mobile-menu-close -mr-2.5 grid size-11 shrink-0 place-items-center rounded-full text-ink">
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="min-h-0 flex-1 divide-y divide-line overflow-y-auto overscroll-contain px-5 pb-3 md:hidden">
          {navigation.map((item, index) => {
            if (item.href === "/service-areas") {
              return <ServiceAreasDropdown key={index} variant="mobile" label={item.label} onNavigate={close} className="site-mobile-menu-areas text-[1.375rem] font-semibold leading-tight" />;
            }
            if (item.href === "/services" && services.length) {
              return (
                <details key={index} className="group">
                  <summary className={row + " cursor-pointer list-none [&::-webkit-details-marker]:hidden"}>
                    {item.label} <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-accent group-open:rotate-180" />
                  </summary>
                  <ul className="border-l border-line pl-4">
                    {services.slice(0, 5).map(service => (
                      <li key={service.slug}><Link className="flex min-h-11 items-center text-base font-semibold" href={"/services/" + service.slug} onClick={close}>{service.navLabel}</Link></li>
                    ))}
                    <li><Link href={item.href} onClick={close} className="flex min-h-11 items-center gap-2 text-base font-semibold text-accent">All Services <ArrowRight aria-hidden="true" className="size-4" /></Link></li>
                  </ul>
                </details>
              );
            }
            return <Link key={index} href={item.href} onClick={close} className={row}>{item.label}</Link>;
          })}
        </nav>
        {(quote.label || phone) && (
          <div className="shrink-0 border-t border-line bg-canvas px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
            {quote.label && <QuoteLink href={quote.href} onClick={close} className="button-primary flex min-h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-center font-semibold">
              {quote.label} <ArrowDown aria-hidden="true" className="size-4" />
            </QuoteLink>}
            {phone && <a href={phoneHref(phone)} onClick={close} className="flex min-h-11 w-full items-center justify-center gap-2 font-semibold text-accent">
              <Phone aria-hidden="true" className="size-[22px]" strokeWidth={1.75} /> Call {formatPhoneDisplay(phone)}
            </a>}
          </div>
        )}
        <div className="hidden p-6 md:block">
          <button ref={tabletCloseButton} type="button" onClick={close} aria-label="Close menu"
            className="site-mobile-menu-close inline-flex min-h-11 items-center gap-2 rounded-full border border-control px-4 font-semibold">
            <span className="site-mobile-menu-label">Close menu</span> <X aria-hidden="true" className="size-4" />
          </button>
          <nav aria-label="Mobile navigation" className="mt-6 flex flex-col">
            {navigation.map((item, index) => item.href === "/service-areas" ? (
              <ServiceAreasDropdown key={index} variant="mobile" label={item.label} onNavigate={close} className="text-xl font-semibold" />
            ) : (
              <Link key={index} href={item.href} onClick={close} className="flex min-h-11 items-center text-xl font-semibold">{item.label}</Link>
            ))}
            {quote.label && <QuoteLink href={quote.href} onClick={close} className="button-primary mt-5 flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-center font-semibold transition-colors">{quote.label}</QuoteLink>}
            {navigation.some(item => item.href === "/services") && services.length > 0 && (
              <details className="group mt-5 border-t border-line pt-2">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
                  Browse Individual Services <ChevronDown aria-hidden="true" className="size-5 text-accent group-open:rotate-180" />
                </summary>
                {services.map(service => (
                  <Link className="flex min-h-11 items-center" key={service.slug} href={`/services/${service.slug}`} onClick={close}>{service.navLabel}</Link>
                ))}
              </details>
            )}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
