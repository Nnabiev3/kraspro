"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function ServiceAreaListToggle({ listId, compactCount, totalCount }: { listId: string; compactCount: number; totalCount: number }) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const list = document.getElementById(listId);
    const inner = list?.closest(".service-areas-inner");
    const site = list?.closest(".public-site");
    if (!list || !inner || !site) return;

    const heading = inner.querySelector(".service-areas-heading");
    const map = inner.querySelector(".service-areas-map-layout");
    const directoryHeading = inner.querySelector(".service-areas-directory-heading");
    const button = inner.querySelector(".service-areas-list-toggle");
    const header = site.querySelector<HTMLElement>(".site-header");
    const bar = site.querySelector<HTMLElement>(".site-mobile-actions");
    const mobile = window.matchMedia("(width < 640px)");
    const viewport = window.visualViewport;
    let frame = 0;

    function fit() {
      if (!mobile.matches || !list || !inner || map?.getAttribute("data-open") === "true") return;
      // Reserve both bars even when temporarily hidden, so the grid stays stable while scrolling.
      const screen = Math.min(window.innerHeight, viewport?.height ?? window.innerHeight);
      const controls = inner.getBoundingClientRect().height - list.getBoundingClientRect().height;
      const usable = screen - (header?.offsetHeight ?? 0) - (bar?.offsetHeight ?? 0) - controls - 4;

      for (const [mode, count] of [["compact", compactCount], ["expanded", totalCount]] as const) {
        const rows = Math.ceil(count / 2);
        const rowHeight = Math.max(26, Math.min(44, Math.floor(usable / rows)));
        list.style.setProperty(`--area-row-size-${mode}`, `${rowHeight}px`);
      }
      list.setAttribute("data-fitted", "");
    }

    function scheduleFit() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    }

    const observer = new ResizeObserver(scheduleFit);
    for (const element of [heading, map, directoryHeading, button, header, bar]) {
      if (element) observer.observe(element);
    }
    window.addEventListener("resize", scheduleFit);
    viewport?.addEventListener("resize", scheduleFit);
    scheduleFit();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", scheduleFit);
      viewport?.removeEventListener("resize", scheduleFit);
      cancelAnimationFrame(frame);
    };
  }, [listId, compactCount, totalCount]);

  return (
    <button
      type="button"
      className="service-areas-list-toggle"
      aria-expanded={expanded}
      aria-controls={listId}
      onClick={event => {
        if (!expanded && event.detail === 0) {
          const links = document.getElementById(listId)?.querySelectorAll<HTMLAnchorElement>("li a");
          const firstHidden = Array.from(links ?? []).find(link => !link.getClientRects().length);
          requestAnimationFrame(() => firstHidden?.focus());
        }
        setExpanded(!expanded);
      }}
    >
      {expanded ? "Show fewer cities" : "Show more cities"}
      {expanded ? <ChevronUp aria-hidden="true" size={16} /> : <ChevronDown aria-hidden="true" size={16} />}
    </button>
  );
}
