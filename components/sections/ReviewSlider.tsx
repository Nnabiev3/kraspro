"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, cloneElement, isValidElement, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type LiHTMLAttributes, type ReactNode } from "react";

export default function ReviewSlider({ children, allSizes = false, autoplay = true }: { children: ReactNode; allSizes?: boolean; autoplay?: boolean }) {
  return allSizes ? <FullReviewSlider autoplay={autoplay}>{children}</FullReviewSlider> : <MobileReviewSlider>{children}</MobileReviewSlider>;
}

function MobileReviewSlider({ children }: { children: ReactNode }) {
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

function realCards(node: HTMLUListElement) {
  return Array.from(node.children).filter(item => !item.hasAttribute("data-peek-only")) as HTMLElement[];
}

function current(node: HTMLUListElement) {
  const mobile = matchMedia("(width < 640px)").matches;
  const frame = node.getBoundingClientRect();
  const pin = frame.left + (mobile ? frame.width / 2 : 0);
  const distances = realCards(node).map(item => {
    const box = item.getBoundingClientRect();
    return Math.abs(pin - (box.left + (mobile ? box.width / 2 : 0)));
  });
  return distances.indexOf(Math.min(...distances));
}

function go(node: HTMLUListElement, index: number, instant = false) {
  const item = realCards(node)[index];
  if (!item) return;
  const mobile = matchMedia("(width < 640px)").matches;
  const frame = node.getBoundingClientRect();
  const box = item.getBoundingClientRect();
  const left = box.left - frame.left + node.scrollLeft - (mobile ? (frame.width - box.width) / 2 : 0);
  node.scrollTo({ left, behavior: instant || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

function FullReviewSlider({ children, autoplay }: { children: ReactNode; autoplay: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const id = useId();
  const slides = Children.toArray(children);
  const total = slides.length;
  const [first, setFirst] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [touch, setTouch] = useState(false);
  const [focus, setFocus] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  useLayoutEffect(() => {
    const node = track.current;
    if (!node) return;
    const breakpoint = matchMedia("(width < 640px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) setPaused(true);
    function keepFocusedCard() {
      if (!node) return;
      const active = Number(node.dataset.activeIndex ?? 0);
      go(node, active, true);
    }
    const onReduced = () => { if (reduced.matches) setPaused(true); };
    keepFocusedCard();
    const seen = new IntersectionObserver(([entry]) => setOnScreen(entry.intersectionRatio >= .35), { threshold: .35 });
    seen.observe(node);
    breakpoint.addEventListener("change", keepFocusedCard);
    reduced.addEventListener("change", onReduced);
    return () => {
      seen.disconnect();
      breakpoint.removeEventListener("change", keepFocusedCard);
      reduced.removeEventListener("change", onReduced);
    };
  }, [total]);

  const rotating = autoplay && total > 1 && !paused && !hover && !touch && !focus && onScreen;
  useEffect(() => {
    if (!rotating) return;
    const interval = window.setInterval(() => {
      const node = track.current;
      if (!node || document.hidden || node.querySelector('[aria-expanded="true"]')) return;
      if (node.scrollWidth - node.clientWidth < 3) return;
      const mobile = matchMedia("(width < 640px)").matches;
      const index = Math.max(0, current(node));
      const wrap = mobile ? index >= total - 1 : node.scrollWidth - node.clientWidth - node.scrollLeft < 3;
      go(node, wrap ? 0 : index + 1, wrap);
    }, 4000);
    return () => clearInterval(interval);
  }, [rotating, total]);

  function handleTrackScroll(node: HTMLUListElement) {
    const index = Math.max(0, current(node));
    node.dataset.activeIndex = String(index);
    setFirst(index);
  }

  function peek(child: ReactNode, key: string) {
    return isValidElement<LiHTMLAttributes<HTMLLIElement>>(child)
      ? cloneElement(child, {
          key, "aria-hidden": true, inert: true, "data-peek-only": "",
        } as LiHTMLAttributes<HTMLLIElement> & { "data-peek-only": string })
      : null;
  }

  return (
    <div role="region" aria-label="Review carousel">
      <ul ref={track} id={id} tabIndex={0} aria-label={autoplay ? "Reviews; use left and right arrows to browse, or Space to toggle automatic scrolling" : "Reviews; use left and right arrows to browse"}
        className="kraspro-review-track mb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onTouchStart={() => setTouch(true)}
        onTouchEnd={() => setTouch(false)}
        onTouchCancel={() => setTouch(false)}
        onFocus={() => setFocus(true)}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false); }}
        onScroll={event => handleTrackScroll(event.currentTarget)}
        onKeyDown={event => {
          if (event.target !== event.currentTarget) return;
          if (autoplay && event.key === " ") {
            event.preventDefault();
            if (!event.repeat) setPaused(value => !value);
            return;
          }
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          const node = event.currentTarget;
          event.preventDefault();
          go(node, Math.max(0, Math.min(total - 1, current(node) + (event.key === "ArrowRight" ? 1 : -1))));
        }}>
        {total > 1 && peek(slides[total - 1], "leading-peek")}
        {slides}
        {total > 1 && peek(slides[0], "trailing-peek")}
      </ul>
      {total > 1 && <div className="mb-5">
        <p aria-live={rotating ? "off" : "polite"} className="sr-only">
          Review {first + 1} of {total}. Automatic scrolling {!autoplay || paused ? "off" : "on"}.
        </p>
        <div className="kraspro-review-progress" aria-hidden="true"
          style={{ "--review-count": total, "--review-index": first } as CSSProperties}>
          <span />
        </div>
      </div>}
    </div>
  );
}
