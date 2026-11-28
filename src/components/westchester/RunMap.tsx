'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';
import type { Map as LeafletMap, LayerGroup } from 'leaflet';
import type { MapRun } from '@/lib/westchester';

// Free OpenStreetMap tiles, no key. Attribution is required by the tile usage policy.
const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
// Rough Westchester bounds, used before markers load and when a filter leaves nothing to show.
const COUNTY_BOUNDS: [[number, number], [number, number]] = [
  [40.88, -73.98],
  [41.37, -73.48],
];

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}

export default function RunMap({ runs, label }: { runs: MapRun[]; label: string }) {
  const el = useRef<HTMLDivElement | null>(null);
  const map = useRef<LeafletMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const lib = useRef<typeof import('leaflet') | null>(null);

  // Create the map once, on the client only.
  useEffect(() => {
    let cancelled = false;
    import('leaflet').then((L) => {
      if (cancelled || !el.current || map.current) return;
      lib.current = L;
      const m = L.map(el.current, { scrollWheelZoom: false });
      L.tileLayer(TILE_URL, { attribution: ATTRIBUTION, maxZoom: 18 }).addTo(m);
      m.fitBounds(COUNTY_BOUNDS);
      map.current = m;
      layer.current = L.layerGroup().addTo(m);
      drawMarkers();
    });
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
      layer.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    drawMarkers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runs]);

  function drawMarkers() {
    const L = lib.current;
    const m = map.current;
    const group = layer.current;
    if (!L || !m || !group) return;
    group.clearLayers();
    for (const r of runs) {
      const seasonal = r.status === 'seasonal_currently_open';
      const icon = L.divIcon({
        className: '',
        html: `<span class="wc-pin${seasonal ? ' wc-pin-seasonal' : ''}" aria-hidden="true"></span>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
        popupAnchor: [0, -10],
      });
      L.marker([r.lat, r.lng], { icon, title: r.name, alt: r.name, keyboard: true })
        .bindPopup(
          `<strong>${escapeHtml(r.name)}</strong><br>${escapeHtml(r.town)}, NY<br>${escapeHtml(r.statusText)} &middot; ${escapeHtml(r.typeText)}<br><a href="${escapeHtml(r.path)}">Hours, permits and rules</a>`,
        )
        .addTo(group);
    }
    if (runs.length > 0) {
      m.fitBounds(L.latLngBounds(runs.map((r) => [r.lat, r.lng] as [number, number])), { padding: [30, 30], maxZoom: 13 });
    } else {
      m.fitBounds(COUNTY_BOUNDS);
    }
  }

  return (
    <div
      ref={el}
      role="region"
      aria-label={label}
      className="relative z-0 h-80 w-full overflow-hidden rounded-2xl border border-[var(--wc-line)] bg-[var(--wc-green-soft)] sm:h-[26rem]"
    />
  );
}
