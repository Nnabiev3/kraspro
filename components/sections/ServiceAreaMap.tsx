"use client";

import { ChevronDown, MapPin } from "lucide-react";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import type { Coordinates } from "@/data/service-area-coordinates";

type CityMarker = { name: string; coordinates: Coordinates; href?: string };

type LeafletMap = {
  fitBounds(coordinates: Coordinates[], options: { padding: Coordinates; maxZoom: number }): void;
  remove(): void;
};

type MapLayer = { addTo(map: LeafletMap): void };

type LeafletMarker = MapLayer & {
  bindTooltip(content: HTMLElement): LeafletMarker;
  bindPopup(content: HTMLElement): LeafletMarker;
};

type Leaflet = {
  Browser: { mobile: boolean };
  map(element: HTMLElement, options: { scrollWheelZoom: boolean; dragging?: boolean; tap?: boolean; tapHold?: boolean; touchZoom?: boolean }): LeafletMap;
  tileLayer(url: string, options: { attribution: string; maxZoom: number }): MapLayer;
  divIcon(options: { html: string; className: string; iconSize: Coordinates; iconAnchor: Coordinates }): object;
  marker(coordinates: Coordinates, options: { icon: object; title: string }): LeafletMarker;
};

const leafletAssets = "https://unpkg.com/leaflet@1.9.4/dist";

export default function ServiceAreaMap({ title, markers }: { title: string; markers: CityMarker[] }) {
  const container = useRef<HTMLDivElement>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [styleReady, setStyleReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const visible = desktop || expanded;

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = `${leafletAssets}/leaflet.css`;
    stylesheet.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    stylesheet.crossOrigin = "anonymous";
    stylesheet.onload = () => setStyleReady(true);
    stylesheet.onerror = () => setFailed(true);
    document.head.append(stylesheet);
    return () => {
      stylesheet.remove();
      setStyleReady(false);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible || !scriptReady || !styleReady || failed || !container.current) return;
    const leaflet = (window as Window & { L?: Leaflet }).L;
    if (!leaflet) {
      setFailed(true);
      return;
    }

    const map = leaflet.map(container.current, {
      scrollWheelZoom: false,
      ...(!desktop && { dragging: !leaflet.Browser.mobile, tap: false, tapHold: false, touchZoom: !leaflet.Browser.mobile }),
    });
    leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    const size = desktop ? 16 : 44;
    const icon = leaflet.divIcon({
      html: '<span class="block size-4 rounded-full border-2 border-white bg-[#5570B4] shadow"></span>',
      className: desktop ? "" : "home-service-map-marker",
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
    });
    for (const { name, coordinates, href } of markers) {
      const tooltip = document.createElement("span");
      tooltip.textContent = name;

      const popup = document.createElement("span");
      if (href) {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = name;
        popup.append(link);
      } else {
        popup.textContent = name;
      }

      leaflet.marker(coordinates, { icon, title: name }).bindTooltip(tooltip).bindPopup(popup).addTo(map);
    }

    map.fitBounds(markers.map(marker => marker.coordinates), { padding: [24, 24], maxZoom: 13 });
    return () => map.remove();
  }, [desktop, failed, markers, scriptReady, styleReady, visible]);

  return (
    <div className="mt-5 md:mt-8">
      <button type="button" aria-expanded={expanded} aria-controls="home-service-map" onClick={() => setExpanded(value => !value)} className="flex min-h-12 w-full items-center gap-2 rounded-xl border border-control bg-panel px-4 text-left font-semibold text-ink md:hidden">
        <MapPin aria-hidden="true" className="size-5 text-accent" />
        {expanded ? "Hide Service Area Map" : "Show Service Area Map"}
        <ChevronDown aria-hidden="true" className={`${expanded ? "rotate-180" : ""} ml-auto size-5 shrink-0 text-accent`} />
      </button>
      <div id="home-service-map" className={`${!visible ? "hidden md:block " : ""}relative isolate mt-3 h-[280px] overflow-hidden rounded-2xl border border-line bg-tint md:mt-0 md:h-[480px]`}>
      {visible && <Script
        src={`${leafletAssets}/leaflet.js`}
        strategy="afterInteractive"
        integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
        crossOrigin="anonymous"
        onReady={() => setScriptReady(true)}
        onError={() => setFailed(true)}
      />}
      <div ref={container} role="region" aria-label={title} className="h-full w-full" />
      {visible && !failed && (!scriptReady || !styleReady) && <p role="status" className="pointer-events-none absolute inset-0 grid place-items-center p-4 text-sm text-copy">Loading map…</p>}
      {failed && <p className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-copy">The map is unavailable. Use the service area links above.</p>}
      <noscript><p className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-copy">Enable JavaScript to view the map.</p></noscript>
      </div>
    </div>
  );
}
