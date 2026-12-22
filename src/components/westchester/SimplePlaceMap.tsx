'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useRef, useState } from 'react';
import type { Map as LeafletMap } from 'leaflet';
import { cn } from '@/lib/cn';

// Same free Esri tiles as RunMap. No API key.
const TILE_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';
const LABEL_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}';
const ATTRIBUTION =
  'Tiles &copy; <a href="https://www.esri.com">Esri</a>, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const PIN_SVG = `<svg viewBox="0 0 34 42" aria-hidden="true" focusable="false"><path class="dr-pin-body" d="M17 41C17 41 2 25.6 2 16a15 15 0 1 1 30 0c0 9.6-15 25-15 25z"/><path d="M17 41C17 41 2 25.6 2 16a15 15 0 1 1 30 0c0 9.6-15 25-15 25z" fill="none" stroke="#fff" stroke-width="2"/><g class="dr-pin-paw" fill="#fff"><ellipse cx="17" cy="19.4" rx="4.6" ry="3.8"/><circle cx="11.6" cy="14.6" r="1.9"/><circle cx="15" cy="11.6" r="1.9"/><circle cx="19" cy="11.6" r="1.9"/><circle cx="22.4" cy="14.6" r="1.9"/></g></svg>`;

/**
 * Small single pin map for NYC trail, swimming and dog beach pages.
 * Leaflet plus Esri tiles, no Google Static Maps key.
 */
export default function SimplePlaceMap({
  lat,
  lng,
  label,
  className,
  zoom = 13,
}: {
  lat: number;
  lng: number;
  label: string;
  className?: string;
  zoom?: number;
}) {
  const el = useRef<HTMLDivElement | null>(null);
  const map = useRef<LeafletMap | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];

    import('leaflet').then((L) => {
      if (cancelled || !el.current || map.current) return;
      const m = L.map(el.current, { scrollWheelZoom: false, zoomControl: false });
      L.control.zoom({ position: 'topright' }).addTo(m);
      const tiles = L.tileLayer(TILE_URL, { attribution: ATTRIBUTION, maxZoom: 16 }).addTo(m);
      L.tileLayer(LABEL_URL, { maxZoom: 16, pane: 'shadowPane' }).addTo(m);

      const markReady = () => {
        if (cancelled) return;
        m.invalidateSize();
        setReady(true);
      };

      tiles.once('load', markReady);
      // Do not leave the skeleton up forever if tiles are slow or blocked.
      timers.push(window.setTimeout(markReady, 2500));

      const icon = L.divIcon({
        className: 'dr-pin-wrap',
        html: `<span class="dr-pin is-active">${PIN_SVG}</span>`,
        iconSize: [34, 42],
        iconAnchor: [17, 41],
      });
      L.marker([lat, lng], { icon, title: label, alt: label, keyboard: true }).addTo(m);
      m.setView([lat, lng], zoom);
      // Absolute containers often need a second pass once layout settles.
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) m.invalidateSize();
        }, 100),
      );
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) m.invalidateSize();
        }, 500),
      );
      map.current = m;
    });
    return () => {
      cancelled = true;
      for (const id of timers) window.clearTimeout(id);
      map.current?.remove();
      map.current = null;
    };
  }, [lat, lng, label, zoom]);

  return (
    <div
      role="region"
      aria-label={label}
      className={cn('relative isolate z-0 h-[240px] overflow-hidden rounded-xl border border-line bg-cream shadow-2 sm:h-[320px]', className)}
    >
      <div ref={el} className="absolute inset-0 z-0" data-map-root />
      <div
        aria-hidden="true"
        className={cn(
          'skeleton pointer-events-none absolute inset-0 z-[500] transition-opacity duration-500',
          ready ? 'opacity-0' : 'opacity-100',
        )}
      />
    </div>
  );
}
