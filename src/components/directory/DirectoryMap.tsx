'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useRef, useState } from 'react';
import type { Map as LeafletMap, LayerGroup, Marker } from 'leaflet';
import type { DirectoryMapPlace } from '@/lib/directoryTypes';
import { cn } from '@/lib/cn';

const TILE_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';
const LABEL_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}';
const ATTRIBUTION =
  'Tiles &copy; <a href="https://www.esri.com">Esri</a>, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const DEFAULT_BOUNDS: [[number, number], [number, number]] = [
  [40.9, -73.95],
  [41.45, -73.1],
];

const PIN_SVG = `<svg viewBox="0 0 34 42" aria-hidden="true" focusable="false"><path class="dr-pin-body" d="M17 41C17 41 2 25.6 2 16a15 15 0 1 1 30 0c0 9.6-15 25-15 25z"/><path d="M17 41C17 41 2 25.6 2 16a15 15 0 1 1 30 0c0 9.6-15 25-15 25z" fill="none" stroke="#fff" stroke-width="2"/><g class="dr-pin-paw" fill="#fff"><ellipse cx="17" cy="19.4" rx="4.6" ry="3.8"/><circle cx="11.6" cy="14.6" r="1.9"/><circle cx="15" cy="11.6" r="1.9"/><circle cx="19" cy="11.6" r="1.9"/><circle cx="22.4" cy="14.6" r="1.9"/></g></svg>`;

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}

function popupHtml(p: DirectoryMapPlace): string {
  return `<div class="dr-popup-body"><div class="dr-popup-name">${escapeHtml(p.name)}</div><div class="dr-popup-meta">${escapeHtml(p.town)}, ${escapeHtml(p.state)} &middot; ${escapeHtml(p.statusText)}</div><a class="dr-popup-link" href="${escapeHtml(p.path)}">View details</a></div>`;
}

/**
 * Multi-pin Leaflet map for directory hubs. Reusable for emergency vets and later local sections.
 */
export default function DirectoryMap({
  places,
  label,
  activeId = null,
  className,
}: {
  places: DirectoryMapPlace[];
  label: string;
  activeId?: string | null;
  className?: string;
}) {
  const el = useRef<HTMLDivElement | null>(null);
  const map = useRef<LeafletMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const lib = useRef<typeof import('leaflet') | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const [ready, setReady] = useState(false);

  function drawMarkers() {
    const L = lib.current;
    const group = layer.current;
    const m = map.current;
    if (!L || !group || !m) return;
    group.clearLayers();
    markers.current.clear();
    const withCoords = places.filter(
      (p) => typeof p.lat === 'number' && typeof p.lng === 'number' && Number.isFinite(p.lat) && Number.isFinite(p.lng),
    );
    for (const p of withCoords) {
      const icon = L.divIcon({
        className: 'dr-pin-wrap',
        html: `<span class="dr-pin${p.id === activeId ? ' is-active' : ''}">${PIN_SVG}</span>`,
        iconSize: [34, 42],
        iconAnchor: [17, 41],
      });
      const marker = L.marker([p.lat as number, p.lng as number], { icon, title: p.name, alt: p.name, keyboard: true });
      marker.bindPopup(popupHtml(p), { closeButton: true, maxWidth: 260 });
      marker.addTo(group);
      markers.current.set(p.id, marker);
    }
    if (withCoords.length === 1) {
      m.setView([withCoords[0].lat as number, withCoords[0].lng as number], 12);
    } else if (withCoords.length > 1) {
      const bounds = L.latLngBounds(withCoords.map((p) => [p.lat as number, p.lng as number]));
      m.fitBounds(bounds.pad(0.18));
    } else {
      m.fitBounds(DEFAULT_BOUNDS);
    }
  }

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
      window.setTimeout(() => !cancelled && setReady(true), 2500);
      m.fitBounds(DEFAULT_BOUNDS);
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
  }, [places, activeId]);

  return (
    <div
      role="region"
      aria-label={label}
      className={cn('relative isolate z-0 h-[280px] overflow-hidden rounded-xl border border-line bg-cream shadow-2 sm:h-[380px]', className)}
      data-directory-map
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
