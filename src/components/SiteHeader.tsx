'use client';

import { AnimatePresence, m } from 'motion/react';
import { LocateFixed, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useState } from 'react';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';
import Logo from '@/components/Logo';

// "Best Dog Runs" points at the top rated section on the homepage until the M4 guide page exists.
const NAV = [
  { href: '/westchester', label: 'Westchester', match: (p: string) => p.startsWith('/westchester') || p.startsWith('/dog-runs') },
  { href: '/#top-rated', label: 'Best Dog Runs', match: () => false },
  { href: '/parks', label: 'NYC', match: (p: string) => /^\/(parks|park|nyc|trails|swimming)(\/|$)/.test(p) },
  { href: '/advertise', label: 'Advertise', match: (p: string) => p.startsWith('/advertise') },
];

const NEAR_ME_HREF = '/westchester#near-me';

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
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative inline-flex min-h-11 items-center rounded-md px-3.5 text-[0.95rem] font-semibold transition-colors',
                  active ? 'text-pine-800' : 'text-ink-700 hover:bg-pine-50 hover:text-pine-800',
                )}
              >
                {n.label}
                {active ? <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-sun-500" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href={NEAR_ME_HREF} className={buttonClass('primary', 'sm', 'hidden sm:inline-flex')}>
            <LocateFixed className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            Find a run near me
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md text-pine-800 transition-colors hover:bg-pine-50 lg:hidden"
            aria-expanded={open}
            aria-controls={sheetId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" /> : <Menu className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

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
                {NAV.map((n) => (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      onClick={() => setOpen(false)}
                      aria-current={n.match(pathname) ? 'page' : undefined}
                      className="flex min-h-14 items-center justify-between text-lg font-semibold text-ink-900 hover:text-pine-700"
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={NEAR_ME_HREF} onClick={() => setOpen(false)} className={buttonClass('primary', 'lg', 'mt-4 w-full')}>
                <LocateFixed className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                Find a run near me
              </Link>
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
