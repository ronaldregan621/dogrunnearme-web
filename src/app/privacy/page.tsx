import type { Metadata } from 'next';
import Link from 'next/link';
import { OutboundTrackedLink } from '@/components/analytics/TrackedLinks';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import Container from '@/components/ui/Container';
import { CONTACT_EMAIL } from '@/lib/site';
import { fitDescription, fitTitle, pageMeta } from '@/lib/seo';

const PATH = '/privacy';
const GOOGLE_PARTNER = 'https://policies.google.com/technologies/partner-sites';
const GOOGLE_OPTOUT = 'https://tools.google.com/dlpage/gaoptout';

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Privacy Policy for DogRunNearMe.com']),
  description: fitDescription([
    'This privacy policy covers Google Analytics, Vercel Analytics, the sponsor form, and the map services DogRunNearMe pages load. Last updated December 21, 2026.',
  ]),
  path: PATH,
});

const linkClass =
  'font-semibold text-pine-700 underline underline-offset-4 hover:text-pine-900 focus-visible:outline-sun-400';

export default function PrivacyPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-pine-800 text-white">
        <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0" />
        <Container className="relative pb-12 pt-6 md:pb-16 md:pt-8">
          <Breadcrumbs tone="light" path={PATH} items={[{ name: 'Home', href: '/' }, { name: 'Privacy' }]} />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow text-sun-400">Site privacy</p>
            <h1 className="text-display-xl mt-4 text-white">Privacy policy</h1>
            <p className="text-body-lg mt-5 max-w-2xl text-pine-100">
              This page describes what DogRunNearMe does with information when you use the site. Last updated December 21,
              2026.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="max-w-3xl space-y-10 text-ink-700">
          <section aria-labelledby="ga-heading">
            <h2 id="ga-heading" className="text-h2 text-ink-900">
              Google Analytics
            </h2>
            <p className="mt-3">
              On the live site, www.dogrunnearme.com and dogrunnearme.com, we use Google Analytics. Local copies and
              preview deployments do not load it.
            </p>
            <p className="mt-3">
              Google Analytics uses cookies. It collects usage data such as the pages viewed, link clicks, device type,
              and approximate location. Google Analytics receives that usage data.
            </p>
            <p className="mt-3">
              We use it to see which pages people open and which links they follow, so we can keep the directory useful.
            </p>
            <p className="mt-3">
              Google explains how it uses information from sites that use its services:{' '}
              <OutboundTrackedLink
                href={GOOGLE_PARTNER}
                destination={GOOGLE_PARTNER}
                placement="privacy_google_partner"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                How Google uses information from sites or apps that use our services
              </OutboundTrackedLink>
              .
            </p>
            <p className="mt-3">
              You can install the{' '}
              <OutboundTrackedLink
                href={GOOGLE_OPTOUT}
                destination={GOOGLE_OPTOUT}
                placement="privacy_google_optout"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Google Analytics opt out add on
              </OutboundTrackedLink>
              .
            </p>
          </section>

          <section aria-labelledby="vercel-heading">
            <h2 id="vercel-heading" className="text-h2 text-ink-900">
              Vercel Analytics
            </h2>
            <p className="mt-3">Vercel Analytics also counts visits to the site.</p>
          </section>

          <section aria-labelledby="form-heading">
            <h2 id="form-heading" className="text-h2 text-ink-900">
              Sponsor form
            </h2>
            <p className="mt-3">
              The form on the{' '}
              <Link href="/advertise" className={linkClass}>
                Advertise
              </Link>{' '}
              page asks for a business name, a contact name, an email address, a phone number, a town, and a sponsor
              tier.
            </p>
            <p className="mt-3">
              Today, sending that form opens your own email app with those details filled in. You decide whether to send
              the message. If you send it, it goes to {CONTACT_EMAIL}.
            </p>
            <p className="mt-3">
              Those form details are not sent to Google Analytics or Vercel Analytics. We record only that the form
              opened an email app.
            </p>
          </section>

          <section aria-labelledby="maps-heading">
            <h2 id="maps-heading" className="text-h2 text-ink-900">
              Maps, Near me, and directions
            </h2>
            <p className="mt-3">
              Maps on this site load tiles from Esri. Westchester dog run pages also embed a map from OpenStreetMap.
              Those services receive the map request from your browser.
            </p>
            <p className="mt-3">
              If you use Near me and allow location access, the browser shares your location with this site so we can
              rank nearby dog runs. That ranking happens in the browser. We do not add that location to the sponsor form
              or to analytics events.
            </p>
            <p className="mt-3">
              Directions links open Google Maps. If you follow one, Google Maps receives the destination from the link.
            </p>
          </section>

          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-h2 text-ink-900">
              Contact
            </h2>
            <p className="mt-3">
              Questions about this page can go to{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
