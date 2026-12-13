"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { useId, useState } from "react";

export default function HomeServiceAreaList({ areas, priority }: {
  areas: { name: string; href: string }[];
  priority: string[];
}) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();

  return (
    <>
      <ul id={listId} className="grid grid-cols-2 gap-x-3 md:flex md:flex-wrap md:gap-3">
        {areas.map(({ name, href }) => (
          <li key={name} className={!expanded && !priority.includes(name) ? "hidden md:list-item" : undefined}>
            <a href={href} className="flex min-h-11 w-full items-center gap-1.5 border-b border-line py-0.5 text-[0.9375rem] font-semibold leading-tight text-ink transition-colors hover:border-control hover:bg-wash md:inline-flex md:w-auto md:rounded-full md:border md:bg-panel md:px-3 md:py-0 md:text-sm md:leading-snug">
              <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-accent" />{name}
            </a>
          </li>
        ))}
      </ul>
      {areas.length > priority.length && (
        <button type="button" aria-expanded={expanded} aria-controls={listId} onClick={() => setExpanded(value => !value)}
          className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-accent md:hidden">
          {expanded ? "Show fewer areas" : `Show all ${areas.length} areas`}
          <ChevronDown aria-hidden="true" className={expanded ? "size-5 rotate-180" : "size-5"} />
        </button>
      )}
    </>
  );
}
