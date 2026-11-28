import Link from 'next/link';
import type { RunWithSlugs } from '@/lib/westchester';
import { firstSentence, formatMiles, typeLabel } from '@/lib/westchester';
import StatusBadge from './StatusBadge';

export default function RunCard({
  run,
  miles,
  showTown = true,
  headingLevel = 3,
}: {
  run: RunWithSlugs;
  miles?: number;
  showTown?: boolean;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const hours = run.hours ? firstSentence(run.hours) : 'Not listed';
  const cost = run.permit_cost ? firstSentence(run.permit_cost) : 'Not listed';
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-[var(--wc-line)] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--wc-green)] hover:shadow-md focus-within:border-[var(--wc-green)]">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <StatusBadge run={run} showSeason />
        <span className="text-xs font-medium text-[var(--wc-muted)]">{typeLabel(run.type)}</span>
      </div>
      <Heading className="font-display text-xl leading-snug text-[var(--wc-ink)]">
        <Link
          href={run.path}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-focus-within:underline"
        >
          {run.name}
        </Link>
      </Heading>
      <p className="mt-1 text-sm text-[var(--wc-muted)]">
        {showTown ? `${run.town}, NY` : run.city_state_zip}
        {typeof miles === 'number' ? <span className="font-semibold text-[var(--wc-green-dark)]">{` · ${formatMiles(miles)}`}</span> : null}
      </p>
      <dl className="mt-4 space-y-2 text-sm">
        <div>
          <dt className="font-semibold text-[var(--wc-ink)]">Hours</dt>
          <dd className="text-[var(--wc-body)]">{hours}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--wc-ink)]">Permit and cost</dt>
          <dd className="text-[var(--wc-body)]">{cost}</dd>
        </div>
      </dl>
    </article>
  );
}
