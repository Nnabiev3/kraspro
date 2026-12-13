"use client";
import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export default function ServiceAreaList({ children, count }: { children: ReactNode; count: number }) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  return <>
    <ul id={id} className="service-area-grid" data-compact={count > 8 && !expanded ? "" : undefined}>{children}</ul>
    {count > 8 && <button type="button" aria-controls={id} aria-expanded={expanded} onClick={() => setExpanded(value => !value)}
      className="service-area-toggle min-h-11 items-center gap-2 font-semibold text-accent">
      {expanded ? "Show fewer areas" : "Show all " + count + " areas"}
      <ChevronDown className={"size-4" + (expanded ? " rotate-180" : "")} aria-hidden="true" />
    </button>}
  </>;
}
