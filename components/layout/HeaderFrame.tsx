"use client";

import { useEffect, useState, type ReactNode } from "react";

export default function HeaderFrame({ children }: { children: ReactNode }) {
  const [atTop, setAtTop] = useState(true);

  const [scrollHidden, setScrollHidden] = useState(false);

  useEffect(() => {
    let previousY = Math.max(0, window.scrollY);
    let downwardDistance = 0;
    function updateHeader() {
      const y = Math.max(0, window.scrollY);
      const delta = y - previousY;
      previousY = y;
      setAtTop(y < 40);
      if (y < 40 || delta < 0) {
        downwardDistance = 0;
        setScrollHidden(false);
      } else {
        downwardDistance += delta;
        if (downwardDistance >= 12) setScrollHidden(true);
      }
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header
      data-scroll-hidden={scrollHidden ? "" : undefined}
      data-at-top={atTop ? "" : undefined}
      className="site-header sticky top-0 z-40 border-b border-line bg-canvas text-ink"
    >
      {children}
    </header>
  );
}
