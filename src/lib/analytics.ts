/**
 * Google Analytics 4 helpers for DogRunNearMe.
 *
 * Production hits go only to G-NPFY9MFW3B from www.dogrunnearme.com / dogrunnearme.com.
 * Local and preview environments never load gtag. Set NEXT_PUBLIC_GA_DEBUG=1 or visit with
 * ?ga_debug=1 to record events to window.__DRNM_GA__ (and the console) without sending them.
 */

export const GA_MEASUREMENT_ID = 'G-NPFY9MFW3B';

export const GA_DEBUG_STORAGE_KEY = 'drnm_ga_debug';

/** Custom event names. sponsor_inquiry_submit and sponsor_click are GA4 key events. */
export const GA_EVENTS = {
  sponsorInquirySubmit: 'sponsor_inquiry_submit',
  sponsorClick: 'sponsor_click',
  advertiseClick: 'advertise_click',
  directionsClick: 'directions_click',
  outboundClick: 'outbound_click',
} as const;

export type GaEventName = (typeof GA_EVENTS)[keyof typeof GA_EVENTS];

export type GaEventParams = Record<string, string | number | boolean | undefined>;

export type GaDebugEntry = {
  type: 'event' | 'page_view' | 'config';
  name?: string;
  params?: GaEventParams;
  page_path?: string;
  at: number;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __DRNM_GA__?: GaDebugEntry[];
    /** Present only in debug mode so browser tests can fire events without a live sponsor. */
    __DRNM_GA_TRACK__?: {
      trackSponsorClick: (sponsorName: string, placement: string) => void;
      trackAdvertiseClick: (placement: string) => void;
      trackDirectionsClick: (placeName: string) => void;
      trackOutboundClick: (destination: string, placement?: string) => void;
      trackSponsorInquirySubmit: (method: 'formspree' | 'mailto') => void;
    };
  }
}

const PRODUCTION_HOSTS = new Set(['www.dogrunnearme.com', 'dogrunnearme.com']);

type QueuedCall = { kind: 'event'; name: string; params: GaEventParams } | { kind: 'page_view'; path: string };

const pendingCalls: QueuedCall[] = [];

/** Flush events that fired before gtag finished loading. */
export function flushGaQueue(): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  while (pendingCalls.length > 0) {
    const call = pendingCalls.shift();
    if (!call) break;
    if (call.kind === 'event') {
      window.gtag('event', call.name, call.params);
    } else {
      window.gtag('event', 'page_view', {
        page_path: call.path,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }
}

export function isProductionAnalyticsHost(hostname: string = typeof window !== 'undefined' ? window.location.hostname : ''): boolean {
  return PRODUCTION_HOSTS.has(hostname);
}

/** Persist debug mode for the tab when ?ga_debug=1 is present. */
export function syncGaDebugFromLocation(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (process.env.NEXT_PUBLIC_GA_DEBUG === '1') {
      window.sessionStorage.setItem(GA_DEBUG_STORAGE_KEY, '1');
      return true;
    }
    const params = new URLSearchParams(window.location.search);
    if (params.get('ga_debug') === '1') {
      window.sessionStorage.setItem(GA_DEBUG_STORAGE_KEY, '1');
      return true;
    }
    return window.sessionStorage.getItem(GA_DEBUG_STORAGE_KEY) === '1';
  } catch {
    return process.env.NEXT_PUBLIC_GA_DEBUG === '1';
  }
}

export function isGaDebugMode(): boolean {
  if (typeof window === 'undefined') return process.env.NEXT_PUBLIC_GA_DEBUG === '1';
  return syncGaDebugFromLocation();
}

/** Load the real gtag library only on the production site. */
export function shouldLoadGtag(): boolean {
  if (typeof window === 'undefined') return false;
  if (isGaDebugMode()) return false;
  return isProductionAnalyticsHost();
}

/** Send hits to GA only from production hosts (never from debug sink). */
export function shouldSendToGa(): boolean {
  if (typeof window === 'undefined') return false;
  if (isGaDebugMode()) return false;
  return isProductionAnalyticsHost() && typeof window.gtag === 'function';
}

function pushDebug(entry: Omit<GaDebugEntry, 'at'>): void {
  if (typeof window === 'undefined') return;
  const full: GaDebugEntry = { ...entry, at: Date.now() };
  window.__DRNM_GA__ = window.__DRNM_GA__ || [];
  window.__DRNM_GA__.push(full);
  if (typeof console !== 'undefined' && typeof console.info === 'function') {
    console.info('[GA debug]', full);
  }
}

function safePath(): string {
  if (typeof window === 'undefined') return '';
  return `${window.location.pathname}${window.location.search}`;
}

/**
 * Fire a custom event. Never throws. Never includes form field values.
 * In debug mode, records locally. On production, calls gtag when available.
 */
export function trackEvent(name: GaEventName | string, params: GaEventParams = {}): void {
  try {
    const cleaned: GaEventParams = {};
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined) continue;
      cleaned[key] = value;
    }
    if (!('page_path' in cleaned)) {
      cleaned.page_path = safePath();
    }

    if (isGaDebugMode()) {
      pushDebug({ type: 'event', name, params: cleaned });
      return;
    }

    if (!isProductionAnalyticsHost()) return;
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, cleaned);
    } else {
      pendingCalls.push({ kind: 'event', name, params: cleaned });
    }
  } catch {
    // Tracking must never break navigation or forms.
  }
}

/** Manual page_view. Used with send_page_view: false to avoid double counting. */
export function trackPageView(pagePath: string): void {
  try {
    const path = pagePath || safePath();
    if (isGaDebugMode()) {
      pushDebug({ type: 'page_view', page_path: path });
      return;
    }
    if (!isProductionAnalyticsHost()) return;
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: path,
        page_location: window.location.href,
        page_title: document.title,
      });
    } else {
      pendingCalls.push({ kind: 'page_view', path });
    }
  } catch {
    // ignore
  }
}

export function trackSponsorInquirySubmit(method: 'formspree' | 'mailto'): void {
  trackEvent(GA_EVENTS.sponsorInquirySubmit, { method });
}

export function trackSponsorClick(sponsorName: string, placement: string): void {
  trackEvent(GA_EVENTS.sponsorClick, {
    sponsor_name: sponsorName,
    placement,
  });
}

export function trackAdvertiseClick(placement: string): void {
  trackEvent(GA_EVENTS.advertiseClick, { placement });
}

export function trackDirectionsClick(placeName: string): void {
  trackEvent(GA_EVENTS.directionsClick, { place_name: placeName });
}

export function trackOutboundClick(destination: string, placement?: string): void {
  trackEvent(GA_EVENTS.outboundClick, {
    destination,
    ...(placement ? { placement } : {}),
  });
}

/** Attach track helpers to window when debug mode is on (for local verification only). */
export function installGaDebugTrackApi(): void {
  if (typeof window === 'undefined' || !isGaDebugMode()) return;
  window.__DRNM_GA__ = window.__DRNM_GA__ || [];
  window.__DRNM_GA_TRACK__ = {
    trackSponsorClick,
    trackAdvertiseClick,
    trackDirectionsClick,
    trackOutboundClick,
    trackSponsorInquirySubmit,
  };
}
