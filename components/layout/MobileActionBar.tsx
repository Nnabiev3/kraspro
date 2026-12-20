"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Hides quick actions where the page already shows a request form or footer actions. */
export default function MobileActionBar({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [contentNear, setContentNear] = useState(false);

  useEffect(() => {
    const actionBar = bar.current;
    const site = actionBar?.closest(".public-site");
    if (!actionBar || !site) return;
    const hero = site.querySelector(".home-hero, .page-photo-hero--viewport");
    const header = site.querySelector(".site-header");
    const targets = site.querySelectorAll(".quote-card, .service-page #quote, .site-footer");

    const headerOffset = pathname === "/" ? 60 : (header?.getBoundingClientRect().height ?? 0);
    const heroObserver = hero && new IntersectionObserver(([entry]) => {
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= headerOffset);
    }, { rootMargin: `-${headerOffset}px 0px 0px` });
    if (hero && heroObserver) heroObserver.observe(hero);

    const intersections = new Map<Element, boolean>();
    let contentObserver: IntersectionObserver | undefined;
    const observeContent = () => {
      contentObserver?.disconnect();
      intersections.clear();
      contentObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => intersections.set(entry.target, entry.isIntersecting));
        setContentNear([...intersections.values()].some(Boolean));
      }, { rootMargin: "0px 0px " + actionBar.offsetHeight + "px" });
      targets.forEach(target => contentObserver?.observe(target));
    };
    observeContent();
    const resizeObserver = new ResizeObserver(observeContent);
    resizeObserver.observe(actionBar);

    return () => {
      heroObserver && heroObserver.disconnect();
      contentObserver?.disconnect();
      resizeObserver.disconnect();
      setPastHero(false);
      setContentNear(false);
    };
  }, [pathname]);

  return (
    <div
      ref={bar}
      data-hero-actions-visible={pastHero ? "" : undefined}
      data-content-near={contentNear ? "" : undefined}
      className="site-mobile-actions fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-panel px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] lg:hidden"
    >
      {children}
    </div>
  );
}
