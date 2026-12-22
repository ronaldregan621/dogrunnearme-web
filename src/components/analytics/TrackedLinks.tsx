'use client';

import Link, { type LinkProps } from 'next/link';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import {
  trackAdvertiseClick,
  trackDirectionsClick,
  trackOutboundClick,
  trackSponsorClick,
} from '@/lib/analytics';

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement>;

function safeTrack(fn: () => void): void {
  try {
    fn();
  } catch {
    // never block navigation
  }
}

/** Internal link or button-styled link to /advertise. */
export function AdvertiseLink({
  placement,
  href = '/advertise',
  children,
  onClick,
  ...rest
}: LinkProps & {
  placement: string;
  children: ReactNode;
  className?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        safeTrack(() => trackAdvertiseClick(placement));
        onClick?.(e);
      }}
    >
      {children}
    </Link>
  );
}

/** Paying sponsor outbound link. Use only for real entries from data/sponsors.json. */
export function SponsorTrackedLink({
  href,
  sponsorName,
  placement,
  children,
  onClick,
  ...rest
}: AnchorProps & {
  href: string;
  sponsorName: string;
  placement: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...rest}
      onClick={(e) => {
        safeTrack(() => trackSponsorClick(sponsorName, placement));
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}

/** Google Maps / directions outbound. Fires directions_click only (not outbound_click). */
export function DirectionsTrackedLink({
  href,
  placeName,
  children,
  onClick,
  ...rest
}: AnchorProps & {
  href: string;
  placeName: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...rest}
      onClick={(e) => {
        safeTrack(() => trackDirectionsClick(placeName));
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}

/** Other outbound links (official sources, nearby businesses, affiliate, etc.). */
export function OutboundTrackedLink({
  href,
  destination,
  placement,
  children,
  onClick,
  ...rest
}: AnchorProps & {
  href: string;
  destination?: string;
  placement?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...rest}
      onClick={(e) => {
        safeTrack(() => trackOutboundClick(destination || href, placement));
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
