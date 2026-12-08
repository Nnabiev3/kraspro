"use client";

import { useEffect, useState, type ReactNode } from "react";

export default function HeaderFrame({ children }: { children: ReactNode }) {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    function updateHeader() {
      setAtTop(window.scrollY < 40);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header
      data-at-top={atTop ? "" : undefined}
      className="site-header sticky top-0 z-40 border-b border-line bg-canvas text-ink"
    >
      {children}
    </header>
  );
}
