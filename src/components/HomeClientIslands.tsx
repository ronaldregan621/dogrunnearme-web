'use client';

import dynamic from 'next/dynamic';
import type { ExplorerItem } from '@/components/westchester/WestchesterExplorer';

const WestchesterExplorer = dynamic(() => import('@/components/westchester/WestchesterExplorer'), {
  ssr: false,
  loading: () => <div className="h-[480px] animate-pulse rounded-xl border border-line bg-cream shadow-4" aria-hidden="true" />,
});

const HeroGameSection = dynamic(() => import('@/components/HeroGameSection'), {
  ssr: false,
  loading: () => <div className="h-64 rounded-xl border border-line bg-cream" aria-hidden="true" />,
});

/** Below-the-fold homepage islands: map preview and ball game, loaded only on the client. */
export function HomeMapPreview({ items }: { items: ExplorerItem[] }) {
  return <WestchesterExplorer mode="preview" items={items} mapLabel="Preview map of open Westchester dog runs" />;
}

export function HomeBallGame() {
  return <HeroGameSection />;
}
