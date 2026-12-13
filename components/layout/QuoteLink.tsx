"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

export default function QuoteLink({ href, closestHomeForm, onClick, ...props }: ComponentProps<typeof Link> & { closestHomeForm?: boolean }) {
  const pathname = usePathname();
  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      const serviceQuote = document.querySelector<HTMLElement>(".service-page #quote");
      if (serviceQuote) {
        event.preventDefault();
        window.location.hash = "quote";
        serviceQuote.focus({ preventScroll: true });
        serviceQuote.scrollIntoView({ block: "start" });
        return;
      }
    }
    if (!closestHomeForm || pathname !== "/" || event.defaultPrevented ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0 ||
      !window.matchMedia("(width < 768px)").matches) return;

    const viewportCenter = window.innerHeight / 2;
    let nearest: HTMLElement | undefined;
    let nearestDistance = Infinity;
    for (const section of document.querySelectorAll<HTMLElement>(".home-quote-section")) {
      const form = section.querySelector("form");
      if (!form?.getClientRects().length) continue;
      const { top, bottom } = form.getBoundingClientRect();
      const distance = Math.max(top - viewportCenter, viewportCenter - bottom, 0);
      if (distance < nearestDistance) {
        nearest = section;
        nearestDistance = distance;
      }
    }

    if (nearest && nearest.id !== "quote") {
      event.preventDefault();
      window.location.hash = nearest.id;
    }
  }
  const cityQuote = /^\/home-remodeling-[a-z0-9-]+-md\/?$/.test(pathname) && href === "/contact";
  return <Link {...props} href={pathname === "/" ? "#quote" : cityQuote ? "#request-quote" : href} onClick={navigate} />;
}
