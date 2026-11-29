import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/ui/MotionProvider";

// Display: Fraunces (variable, opsz and SOFT axes). Body and UI: Plus Jakarta Sans. Both self hosted by next/font.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  display: "swap",
  variable: "--font-fraunces",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    template: '%s | DogRunNearMe',
    default: 'DogRunNearMe - The Best NYC Dog Parks, Voted by Redditors',
  },
  description: "Find the best dog parks in NYC with off-leash hours, user photos, and safety reviews. Your guide to dog-friendly parks in Manhattan, Brooklyn, Queens, and more.",
  keywords: "dog park near me, dog parks NYC, dog parks within 5 mi, NYC off-leash hours, best dog parks Brooklyn, dog-friendly parks Manhattan, dog park reviews, local dog parks",
};

export const viewport: Viewport = {
  themeColor: "#24573F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "DogRunNearMe",
    url: "https://www.dogrunnearme.com",
    logo: "https://www.dogrunnearme.com/favicon.ico",
  };

  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DogRunNearMe",
    url: "https://www.dogrunnearme.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.dogrunnearme.com/parks?query={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:title" content="Best Dog Parks in NYC 2025 | Voted by r/AskNYC" />
        <meta property="og:description" content="The ultimate guide to NYC's top dog runs, featuring off-leash hours, safety ratings, and user-submitted photos." />
        <meta property="og:image" content="https://www.dogrunnearme.com/og-image.png" />
        <meta property="og:url" content="https://www.dogrunnearme.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        {/* Scroll reveals start hidden. Without JavaScript, show everything. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen bg-white font-sans text-ink-700 antialiased">
        <a
          href="#main"
          className="sr-only rounded-md bg-pine-700 px-4 py-3 font-semibold text-white shadow-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100]"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
