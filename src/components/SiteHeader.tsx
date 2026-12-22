'use client';

import { AnimatePresence, m } from 'motion/react';
import { LocateFixed, Menu, X } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useState } from 'react';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';
import Logo from '@/components/Logo';
import { AdvertiseLink } from '@/components/analytics/TrackedLinks';

// "Best Dog Runs" points at the top rated section on the homepage until the M4 guide page exists.
const NAV = [
  {
    href: '/westchester',
    label: 'Westchester',
    match: (p: string) => (p.startsWith('/westchester') && !p.startsWith('/westchester/best-dog-runs')) || p.startsWith('/dog-runs'),
  },
  { href: '/westchester/best-dog-runs', label: 'Best Dog Runs', match: (p: string) => p.startsWith('/westchester/best-dog-runs') },
  { href: '/parks', label: 'All Parks', match: (p: string) => p === '/parks' || p.startsWith('/parks/') },
  { href: '/nyc', label: 'NYC', match: (p: string) => /^\/(park|nyc)(\/|$)/.test(p) },
  { href: '/advertise', label: 'Advertise', match: (p: string) => p.startsWith('/advertise'), advertise: true },
];

const DIRECTORY_LINKS = [
  {
    href: '/dog-groomers',
    label: 'Dog groomers',
    match: (p: string) => p.startsWith('/dog-groomers') || p.startsWith('/self-serve-dog-wash'),
  },
  {
    href: '/dog-daycare',
    label: 'Dog daycare',
    match: (p: string) => p.startsWith('/dog-daycare') || p.startsWith('/dog-boarding') || p.startsWith('/dog-training'),
  },
  {
    href: '/dog-friendly-restaurants',
    label: 'Dog friendly restaurants',
    match: (p: string) => p.startsWith('/dog-friendly-restaurants'),
  },
  {
    href: '/low-cost-vets',
    label: 'Low cost vet care',
    match: (p: string) => p.startsWith('/low-cost-vets'),
  },
];

const NEAR_ME_HREF = '/parks#near-me';

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sheetId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-[250ms] ease-out-expo',
        scrolled || open ? 'border-b border-line/70 bg-white/85 shadow-1 backdrop-blur-md' : 'border-b border-transparent bg-white',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-5 md:h-[4.5rem] md:px-8">
        <Link href="/" className="rounded-md" aria-label="DogRunNearMe home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => {
            const active = n.match(pathname);
            const className = cn(
              'relative inline-flex min-h-11 items-center rounded-md px-3.5 text-[0.95rem] font-semibold transition-colors',
              active ? 'text-pine-800' : 'text-ink-700 hover:bg-pine-50 hover:text-pine-800',
            );
            const label = (
              <>
                {n.label}
                {active ? <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-sun-500" /> : null}
              </>
            );
            if ('advertise' in n && n.advertise) {
              return (
                <AdvertiseLink key={n.href} href={n.href} placement="header_nav" aria-current={active ? 'page' : undefined} className={className}>
                  {label}
                </AdvertiseLink>
              );
            }
            return (
              <Link key={n.href} href={n.href} aria-current={active ? 'page' : undefined} className={className}>
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href={NEAR_ME_HREF} className={buttonClass('primary', 'sm', 'hidden sm:inline-flex')}>
            <Icon icon={LocateFixed} size={20} />
            Find a run near me
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md text-pine-800 transition-colors hover:bg-pine-50 lg:hidden"
            aria-expanded={open}
            aria-controls={sheetId}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon icon={open ? X : Menu} size={24} />
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <nav
        aria-label="Local directories"
        className="hidden border-t border-line/60 lg:block"
      >
        <ul className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-x-1 gap-y-1 px-5 py-1.5 md:px-8">
          {DIRECTORY_LINKS.map((n) => {
            const active = n.match(pathname);
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-9 items-center rounded-md px-2.5 text-sm font-semibold transition-colors',
                    active ? 'bg-pine-50 text-pine-800' : 'text-ink-700 hover:bg-pine-50 hover:text-pine-800',
                  )}
                >
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <AnimatePresence initial={false}>
        {open ? (
          <m.div
            id={sheetId}
            key="sheet"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full border-b border-line bg-white shadow-3 lg:hidden"
          >
            <nav aria-label="Main" className="mx-auto max-w-[1200px] px-5 pb-6 pt-2 md:px-8">
              <ul className="divide-y divide-line">
                {[...NAV, ...DIRECTORY_LINKS.filter((d) => !NAV.some((n) => n.href === d.href))].map((n) => {
                  const mobileClass =
                    'flex min-h-14 items-center justify-between text-lg font-semibold text-ink-900 hover:text-pine-700';
                  const current = n.match(pathname) ? 'page' : undefined;
                  return (
                    <li key={n.href}>
                      {'advertise' in n && n.advertise ? (
                        <AdvertiseLink
                          href={n.href}
                          placement="header_mobile_nav"
                          onClick={() => setOpen(false)}
                          aria-current={current}
                          className={mobileClass}
                        >
                          {n.label}
                        </AdvertiseLink>
                      ) : (
                        <Link
                          href={n.href}
                          onClick={() => setOpen(false)}
                          aria-current={current}
                          className={mobileClass}
                        >
                          {n.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
              <Link href={NEAR_ME_HREF} onClick={() => setOpen(false)} className={buttonClass('primary', 'lg', 'mt-4 w-full')}>
                <Icon icon={LocateFixed} size={20} />
                Find a run near me
              </Link>
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
