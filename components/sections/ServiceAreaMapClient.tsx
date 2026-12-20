"use client";

import { ChevronDown, MapPin } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useId, useRef, useState } from "react";
import type { ServiceAreaMapProps } from "./ServiceAreaMap";

const Map = dynamic(() => import("./ServiceAreaMap"), { ssr: false });

export default function ServiceAreaMapClient(props: ServiceAreaMapProps) {
  const id = useId();
  const frame = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { rootMargin: "200px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div className="service-areas-map-layout" data-open={expanded}>
    <button className="service-areas-map-toggle button-secondary" type="button" aria-expanded={expanded}
      aria-controls={id} onClick={() => setExpanded(value => !value)}>
      <MapPin size={16} aria-hidden="true" />
      {expanded ? "Hide service area map" : "Show service area map"}
      <ChevronDown size={16} aria-hidden="true" />
    </button>
    <div id={id} ref={frame} className="service-areas-map-frame">
      {visible && <Map {...props} />}
      <noscript><p className="p-3 text-copy">Enable JavaScript to view the map.</p></noscript>
    </div>
  </div>;
}
