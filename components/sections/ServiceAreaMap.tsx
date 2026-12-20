"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import type { Coordinates } from "@/data/site";

export type ServiceAreaMapProps = {
  title: string;
  currentCity?: string;
  markers: { name: string; coordinates: Coordinates; href: string }[];
};

type LeafletMap = {
  fitBounds(coordinates: Coordinates[], options: { padding: Coordinates; maxZoom: number; animate: boolean }): void;
  invalidateSize(options: { pan: boolean }): void;
  getZoom(): number;
  mouseEventToContainerPoint(event: MouseEvent): object;
  setZoomAround(point: object, zoom: number, options: { animate: boolean }): void;
  remove(): void;
};
type MapLayer = { addTo(map: LeafletMap): void };
type LeafletMarker = {
  addTo(map: LeafletMap): LeafletMarker;
  bindTooltip(content: HTMLElement): LeafletMarker;
  bindPopup(content: HTMLElement): LeafletMarker;
  getElement(): HTMLElement | undefined;
  openTooltip(): void;
  closeTooltip(): void;
};
type Leaflet = {
  map(element: HTMLElement, options: { scrollWheelZoom: boolean; dragging?: boolean; tapHold?: boolean }): LeafletMap;
  tileLayer(url: string, options: { attribution: string; maxZoom: number }): MapLayer;
  divIcon(options: { html: string; className: string; iconSize: Coordinates; iconAnchor: Coordinates; popupAnchor: Coordinates }): object;
  marker(coordinates: Coordinates, options: { icon: object; title: string; zIndexOffset: number; autoPanOnFocus: boolean }): LeafletMarker;
};
const leafletAssets = "https://unpkg.com/leaflet@1.9.4/dist";

export default function ServiceAreaMap({ title, markers, currentCity }: ServiceAreaMapProps) {
  const container = useRef<HTMLDivElement>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [styleReady, setStyleReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = leafletAssets + "/leaflet.css";
    stylesheet.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    stylesheet.crossOrigin = "anonymous";
    stylesheet.onload = () => setStyleReady(true);
    stylesheet.onerror = () => setFailed(true);
    document.head.append(stylesheet);
    return () => stylesheet.remove();
  }, []);

  useEffect(() => {
    const node = container.current;
    const leaflet = (window as Window & { L?: Leaflet }).L;
    if (!node || !leaflet || !styleReady || !scriptReady || failed) return;
    const section = node.closest<HTMLElement>("[data-service-areas]");
    const links = Array.from(section?.querySelectorAll<HTMLAnchorElement>("[data-area-city]") ?? []);
    const map = leaflet.map(node, {
      scrollWheelZoom: false,
      dragging: !matchMedia("(pointer: coarse)").matches,
      tapHold: false,
    });
    const bounds = markers.map(marker => marker.coordinates);
    const fit = () => map.fitBounds(bounds, { padding: [24, 24], maxZoom: 13, animate: false });
    fit();
    leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);
    const clear: (() => void)[] = [];
    const size = matchMedia("(pointer: coarse)").matches ? 32 : 22;
    for (const { name, coordinates, href } of markers) {
      const current = name === currentCity;
      const icon = leaflet.divIcon({
        html: '<span aria-hidden="true"></span>',
        className: current ? "service-area-marker is-current" : "service-area-marker",
        iconSize: [size, size], iconAnchor: [size / 2, size / 2], popupAnchor: [0, -size / 2],
      });
      const tooltip = document.createElement("span");
      tooltip.textContent = name;
      const popup = document.createElement("a");
      popup.href = href;
      popup.textContent = name;
      const marker = leaflet.marker(coordinates, {
        icon, title: name, zIndexOffset: current ? 1000 : 0, autoPanOnFocus: false,
      }).bindTooltip(tooltip).bindPopup(popup).addTo(map);
      const element = marker.getElement();
      element?.setAttribute("aria-label", name);
      const link = links.find(item => item.dataset.areaCity === name);
      if (!element || !link) continue;
      function sync(target: HTMLElement, on: () => void, off: () => void) {
        let hovered = target.matches(":hover"), focused = document.activeElement === target;
        const update = () => (hovered || focused ? on : off)();
        const over = () => { hovered = true; update(); };
        const out = () => { hovered = false; update(); };
        const focus = () => { focused = true; update(); };
        const blur = () => { focused = false; update(); };
        target.addEventListener("pointerenter", over);
        target.addEventListener("pointerleave", out);
        target.addEventListener("focus", focus);
        target.addEventListener("blur", blur);
        if (hovered || focused) update();
        clear.push(() => {
          target.removeEventListener("pointerenter", over);
          target.removeEventListener("pointerleave", out);
          target.removeEventListener("focus", focus);
          target.removeEventListener("blur", blur);
          off();
        });
      }
      sync(link, () => { element.classList.add("is-highlighted"); marker.openTooltip(); },
        () => { element.classList.remove("is-highlighted"); marker.closeTooltip(); });
      sync(element, () => link.classList.add("is-highlighted"), () => link.classList.remove("is-highlighted"));
    }
    let lastWheel = 0;
    const wheel = (event: WheelEvent) => {
      if (!event.ctrlKey || !event.deltaY) return;
      event.preventDefault();
      const now = performance.now();
      if (now - lastWheel < 140) return;
      lastWheel = now;
      map.setZoomAround(map.mouseEventToContainerPoint(event), map.getZoom() + (event.deltaY < 0 ? 1 : -1), { animate: false });
    };
    node.addEventListener("wheel", wheel, { passive: false });
    let width = node.clientWidth, height = node.clientHeight;
    const observer = new ResizeObserver(() => {
      if (!node.clientWidth || !node.clientHeight || (node.clientWidth === width && node.clientHeight === height)) return;
      width = node.clientWidth; height = node.clientHeight;
      map.invalidateSize({ pan: false });
      fit();
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      node.removeEventListener("wheel", wheel);
      clear.forEach(cleanup => cleanup());
      map.remove();
    };
  }, [currentCity, failed, markers, scriptReady, styleReady]);

  return <>
    <Script src={leafletAssets + "/leaflet.js"} strategy="afterInteractive"
      integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossOrigin="anonymous"
      onReady={() => setScriptReady(true)} onError={() => setFailed(true)} />
    <div ref={container} role="region" aria-label={title} className="absolute inset-0" />
    {!failed && (!scriptReady || !styleReady) && <p role="status" className="pointer-events-none absolute inset-0 grid place-items-center p-4 text-sm text-copy">Loading map…</p>}
    {failed && <p className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-copy">The map is unavailable. Use the city links.</p>}
  </>;
}
