'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useRef, useState } from 'react';
import type { Map as LeafletMap, LayerGroup, Marker } from 'leaflet';
import type { MapRun } from '@/lib/westchester';
import { cn } from '@/lib/cn';

// Esri World Light Gray Canvas: a soft, light basemap with a separate label layer. No key needed.
// CARTO basemaps started requiring an API key in 2026, which showed "API key required" on every tile.
const TILE_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';
const LABEL_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}';
const ATTRIBUTION =
  'Tiles &copy; <a href="https://www.esri.com">Esri</a>, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
// Rough Westchester bounds, used before markers load and when a filter leaves nothing to show.
const COUNTY_BOUNDS: [[number, number], [number, number]] = [
  [40.88, -73.98],
  [41.37, -73.48],
];

const PIN_SVG = `<svg viewBox="0 0 34 42" aria-hidden="true" focusable="false"><path class="dr-pin-body" d="M17 41C17 41 2 25.6 2 16a15 15 0 1 1 30 0c0 9.6-15 25-15 25z"/><path d="M17 41C17 41 2 25.6 2 16a15 15 0 1 1 30 0c0 9.6-15 25-15 25z" fill="none" stroke="#fff" stroke-width="2"/><g class="dr-pin-paw" fill="#fff"><ellipse cx="17" cy="19.4" rx="4.6" ry="3.8"/><circle cx="11.6" cy="14.6" r="1.9"/><circle cx="15" cy="11.6" r="1.9"/><circle cx="19" cy="11.6" r="1.9"/><circle cx="22.4" cy="14.6" r="1.9"/></g></svg>`;
function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}

// Popup thumbnail: the run's illustrative photo through the Next image optimizer (384 is one of its default sizes).
// Decorative (empty alt), because the run name sits right under it.
function thumbHtml(r: MapRun): string {
  if (!r.photo) return '';
  const src = `/_next/image?url=${encodeURIComponent(r.photo)}&w=384&q=70`;
  return `<div class="dr-popup-thumb"><img src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async" width="384" height="288"></div>`;
}

function popupHtml(r: MapRun): string {
  const state = r.state || 'NY';
  return `${thumbHtml(r)}<div class="dr-popup-body"><div class="dr-popup-name">${escapeHtml(r.name)}</div><div class="dr-popup-meta">${escapeHtml(r.town)}, ${escapeHtml(state)} &middot; ${escapeHtml(r.statusText)}</div><div class="dr-popup-meta">${escapeHtml(r.typeText)}</div><a class="dr-popup-link" href="${escapeHtml(r.path)}">View details</a></div>`;
}

export default function RunMap({
  runs,
  label,
  activeId = null,
  onPinHover,
  className,
  refreshKey = null,
}: {
  runs: MapRun[];
  label: string;
  activeId?: string | null;
  onPinHover?: (id: string | null) => void;
  className?: string;
  refreshKey?: string | number | null;
}) {
  const el = useRef<HTMLDivElement | null>(null);
  const map = useRef<LeafletMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const lib = useRef<typeof import('leaflet') | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const hoverCb = useRef(onPinHover);
  hoverCb.current = onPinHover;
  const [ready, setReady] = useState(false);

  // Leaflet loads on the client only, after the page is interactive.
  useEffect(() => {
    let cancelled = false;
    const markerMap = markers.current;
    import('leaflet').then((L) => {
      if (cancelled || !el.current || map.current) return;
      lib.current = L;
      const m = L.map(el.current, { scrollWheelZoom: false, zoomControl: false });
      L.control.zoom({ position: 'topright' }).addTo(m);
      const tiles = L.tileLayer(TILE_URL, { attribution: ATTRIBUTION, maxZoom: 16 }).addTo(m);
      L.tileLayer(LABEL_URL, { maxZoom: 16, pane: 'shadowPane' }).addTo(m);
      tiles.once('load', () => !cancelled && setReady(true));
      // Do not leave the skeleton up forever if tiles are slow or blocked.
      window.setTimeout(() => !cancelled && setReady(true), 2500);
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
      markerMap.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    drawMarkers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runs]);

  // Highlight the pin for the hovered or focused card.
  useEffect(() => {
    for (const [id, marker] of markers.current) {
      const node = marker.getElement();
      const on = id === activeId;
      node?.classList.toggle('is-active', on);
      node?.querySelector('.dr-pin')?.classList.toggle('is-active', on);
      marker.setZIndexOffset(on ? 1000 : 0);
    }
  }, [activeId]);

  // When the map starts hidden (mobile list/map toggle) and becomes visible, Leaflet needs a resize.
  useEffect(() => {
    const node = el.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const refresh = () => {
      const mapInstance = map.current;
      if (!mapInstance) return;
      mapInstance.invalidateSize({ animate: false });
      drawMarkers();
    };
    const observer = new ResizeObserver(() => refresh());
    observer.observe(node);
    // Also watch the outer wrapper, which is what ParksDirectory hides and shows.
    if (node.parentElement) observer.observe(node.parentElement);
    refresh();
    const t = window.setTimeout(refresh, 50);
    return () => {
      observer.disconnect();
      window.clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, runs, refreshKey]);

  function drawMarkers() {
    const L = lib.current;
    const m = map.current;
    const group = layer.current;
    if (!L || !m || !group) return;
    group.clearLayers();
    markers.current.clear();
    runs.forEach((r, i) => {
      const seasonal = r.status === 'seasonal_currently_open';
      const icon = L.divIcon({
        className: 'dr-pin-wrap',
        html: `<span class="dr-pin${seasonal ? ' dr-pin-seasonal' : ''}" style="--pin-delay:${Math.min(i, 30) * 30}ms">${PIN_SVG}</span>`,
        iconSize: [34, 42],
        iconAnchor: [17, 41],
        popupAnchor: [0, -38],
      });
      const marker = L.marker([r.lat, r.lng], { icon, title: r.name, alt: r.name, keyboard: true, riseOnHover: true })
        .bindPopup(popupHtml(r), { closeButton: true, autoPanPadding: [24, 24] })
        .on('mouseover', () => hoverCb.current?.(r.id))
        .on('mouseout', () => hoverCb.current?.(null))
        .addTo(group);
      markers.current.set(r.id, marker);
    });
    if (runs.length > 0) {
      m.fitBounds(L.latLngBounds(runs.map((r) => [r.lat, r.lng] as [number, number])), { padding: [40, 40], maxZoom: 14 });
    } else {
      m.fitBounds(COUNTY_BOUNDS);
    }
  }

  return (
    <div
      role="region"
      aria-label={label}
      className={cn('relative isolate z-0 overflow-hidden rounded-xl border border-line bg-cream shadow-4', className)}
    >
      <div ref={el} className="absolute inset-0" />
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
