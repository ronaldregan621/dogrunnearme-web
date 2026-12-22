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
  waitForDocumentTitle,
} from '@/lib/analytics';

/**
 * Loads gtag only on the production host.
 *
 * Landing page_view comes from gtag('config') (send_page_view default true).
 * Every later App Router navigation (Link, back, forward, query-only) sends one
 * manual page_view after the document title updates. We do not skip based on
 * whether gtag wrapped history.pushState: Enhanced measurement history events
 * do not reliably count Next.js App Router navigations, and skipping left
 * in-site views missing while custom events such as advertise_click still fired.
 *
 * Safe local test: NEXT_PUBLIC_GA_DEBUG=1 or ?ga_debug=1 records to window.__DRNM_GA__
 * and never contacts Google.
 */
function GaPageViews({ production }: { production: boolean }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastSentPath = useRef<string | null>(null);
  const lastTitle = useRef<string>('');
  const isFirst = useRef(true);
  const sendGeneration = useRef(0);

  useEffect(() => {
    syncGaDebugFromLocation();
    const search = searchParams?.toString();
    const path = `${pathname || '/'}${search ? `?${search}` : ''}`;
    if (lastSentPath.current === path) return;

    const previousTitle = lastTitle.current || (typeof document !== 'undefined' ? document.title : '');

    if (isFirst.current) {
      isFirst.current = false;
      lastSentPath.current = path;
      lastTitle.current = typeof document !== 'undefined' ? document.title : '';
      // Debug mode has no gtag config hit, so record the landing view locally.
      if (!production) trackPageView(path);
      return;
    }

    const generation = ++sendGeneration.current;
    let cancelled = false;
    void (async () => {
      try {
        await waitForDocumentTitle(previousTitle);
        if (cancelled || generation !== sendGeneration.current) return;
        if (lastSentPath.current === path) return;
        lastSentPath.current = path;
        lastTitle.current = typeof document !== 'undefined' ? document.title : '';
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
