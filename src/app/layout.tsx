import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/ui/MotionProvider";
import JsonLd from "@/components/seo/JsonLd";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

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

// Every page sets its own title, description, canonical, Open Graph and Twitter tags through pageMeta() in
// src/lib/seo.ts. These are fallbacks only. The share image comes from app/opengraph-image.tsx (OG_IMAGE in seo.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | DogRunNearMe',
    default: 'Dog Runs Near Me in Westchester County, NY | DogRunNearMe',
  },
  description:
    'Find a dog run near you in Westchester County or New York City. Search by town or ZIP, see hours, permit costs, small dog areas and directions for each run.',
  // App Router also ships favicon.ico, icon.svg, icon.png, and apple-icon.png from src/app/.
  // These public paths cover direct requests and the sized PNG fallbacks.
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: { siteName: SITE_NAME, type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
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
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/apple-touch-icon.png`,
    description:
      "Local directory of public dog runs in Westchester County, New York, with a New York City guide and a Fairfield County, CT overview.",
    areaServed: [
      { "@type": "AdministrativeArea", name: "Westchester County, NY" },
      { "@type": "City", name: "New York, NY" },
      { "@type": "AdministrativeArea", name: "Fairfield County, CT" },
    ],
  };

  // No SearchAction: town and ZIP lookup is client side navigation to town pages, not a searchable URL template.
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <head>
        <JsonLd data={orgJsonLd} />
        <JsonLd data={siteJsonLd} />
      </head>
      <body className="min-h-screen overflow-x-clip bg-white font-sans text-ink-700 antialiased">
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
        <GoogleAnalytics />
      </body>
    </html>
  );
}
