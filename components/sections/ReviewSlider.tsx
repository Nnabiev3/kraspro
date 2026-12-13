"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, useRef, useState, type ReactNode } from "react";

export default function ReviewSlider({ children }: { children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const count = Children.count(children);
  const [active, setActive] = useState(0);

  function move(direction: number) {
    const track = list.current;
    if (!track) return;
    const index = (active + direction + count) % count;
    const item = track.children[index] as HTMLElement | undefined;
    track.scrollTo({
      left: item?.offsetLeft ?? 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <>
      <ul ref={list} className="home-review-slides mb-4 grid gap-4 sm:grid-cols-2 md:mb-6 md:gap-5 lg:grid-cols-3 lg:gap-6"
        onScroll={event => {
          const track = event.currentTarget;
          const items = Array.from(track.children) as HTMLElement[];
          const nearest = items.reduce((best, item, index) =>
            Math.abs(item.offsetLeft - track.scrollLeft) < Math.abs(items[best].offsetLeft - track.scrollLeft) ? index : best, 0);
          setActive(nearest);
        }}>
        {children}
      </ul>
      {count > 1 && (
        <div className="mb-4 flex items-center justify-between md:hidden">
          <button type="button" aria-label="Previous review" onClick={() => move(-1)} className="grid size-11 place-items-center rounded-full border border-control text-accent"><ArrowLeft aria-hidden="true" size={20} /></button>
          <span aria-live="polite" className="font-semibold tabular-nums">{active + 1} / {count}</span>
          <button type="button" aria-label="Next review" onClick={() => move(1)} className="grid size-11 place-items-center rounded-full border border-control text-accent"><ArrowRight aria-hidden="true" size={20} /></button>
        </div>
      )}
    </>
  );
}
