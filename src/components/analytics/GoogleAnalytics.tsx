'use client';

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import {
  GA_MEASUREMENT_ID,
  flushGaQueue,
  gtagHistoryPageViewsActive,
  installGaDebugTrackApi,
  isGaDebugMode,
  shouldLoadGtag,
  syncGaDebugFromLocation,
  trackPageView,
  waitForDocumentTitle,
} from '@/lib/analytics';

/**
 * Loads gtag only on the production host.
 *
 * Landing page_view comes from gtag config. Client navigations (Link, Back,
 * query-only changes such as ?from= and ?near=) are counted once:
 * - If gtag wrapped history.pushState, Enhanced measurement sends that view.
 * - Otherwise this listener sends one manual page_view after the title updates.
 *
 * Safe local test: NEXT_PUBLIC_GA_DEBUG=1 or ?ga_debug=1 records to window.__DRNM_GA__
 * and never contacts Google.
 */
function GaPageViews({ production }: { production: boolean }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPath = useRef<string | null>(null);
  const lastTitle = useRef<string>('');
  const isFirst = useRef(true);

  useEffect(() => {
    syncGaDebugFromLocation();
    const search = searchParams?.toString();
    const path = `${pathname || '/'}${search ? `?${search}` : ''}`;
    if (lastPath.current === path) return;
    const previousTitle = lastTitle.current || (typeof document !== 'undefined' ? document.title : '');
    lastPath.current = path;

    if (isFirst.current) {
      isFirst.current = false;
      lastTitle.current = typeof document !== 'undefined' ? document.title : '';
      // Debug mode has no gtag config hit, so record the landing view locally.
      if (!production) trackPageView(path);
      return;
    }

    let cancelled = false;
    void (async () => {
      try {
        await waitForDocumentTitle(previousTitle);
        if (cancelled) return;
        lastTitle.current = document.title;
        if (production && gtagHistoryPageViewsActive()) return;
        trackPageView(path);
      } catch {
        // never block navigation
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [pathname, searchParams, production]);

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
        <GaPageViews production={false} />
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
          gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
        `}
      </Script>
      <Suspense fallback={null}>
        <GaPageViews production={true} />
      </Suspense>
    </>
  );
}

export default function GoogleAnalytics() {
  return <GaLoader />;
}
