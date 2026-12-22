'use client';

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import {
  GA_MEASUREMENT_ID,
  flushGaQueue,
  installGaDebugTrackApi,
  isGaDebugMode,
  shouldLoadGtag,
  syncGaDebugFromLocation,
  trackPageView,
} from '@/lib/analytics';

/**
 * Loads gtag only on the production host. Page views are sent manually with
 * send_page_view: false so client navigations are counted once. In the GA4 Admin
 * UI, turn off Enhanced measurement "Page changes based on browser history events"
 * so history listeners do not double-count those same navigations.
 *
 * Safe local test: NEXT_PUBLIC_GA_DEBUG=1 or ?ga_debug=1 records to window.__DRNM_GA__
 * and never contacts Google.
 */
function GaPageViews() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    syncGaDebugFromLocation();
    const search = searchParams?.toString();
    const path = `${pathname || '/'}${search ? `?${search}` : ''}`;
    if (lastPath.current === path) return;
    lastPath.current = path;
    trackPageView(path);
  }, [pathname, searchParams]);

  return null;
}

function GaLoader() {
  const [load, setLoad] = useState(false);
  const [debug, setDebug] = useState(false);

  useEffect(() => {
    const debugOn = isGaDebugMode();
    setDebug(debugOn);
    setLoad(!debugOn && shouldLoadGtag());
  }, []);

  useEffect(() => {
    if (!debug) return;
    installGaDebugTrackApi();
  }, [debug]);

  if (debug) {
    return (
      <Suspense fallback={null}>
        <GaPageViews />
      </Suspense>
    );
  }

  if (!load) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
        onLoad={() => {
          flushGaQueue();
        }}
      />
      <Script
        id="ga4-init"
        strategy="afterInteractive"
        onReady={() => {
          flushGaQueue();
        }}
      >
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false, anonymize_ip: true });
        `}
      </Script>
      <Suspense fallback={null}>
        <GaPageViews />
      </Suspense>
    </>
  );
}

export default function GoogleAnalytics() {
  return <GaLoader />;
}
