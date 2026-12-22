import Link from 'next/link';
import { lowCostVetGuidance } from '@/lib/lowCostVets';

export default function LowCostVetGuidance() {
  const g = lowCostVetGuidance;

  return (
    <section aria-labelledby="low-cost-vet-guidance">
      <h2 id="low-cost-vet-guidance" className="font-display text-2xl font-bold text-pine-950">
        {g.how_to_use.title}
      </h2>
      <p className="mt-3 text-ink-700">{g.how_to_use.intro}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-700">
        {g.how_to_use.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-md border border-pine-200 bg-white p-5">
          <h3 className="font-semibold text-pine-950">{g.emergency.title}</h3>
          <p className="mt-2 text-sm text-ink-700">{g.emergency.body}</p>
          <Link
            href={g.emergency.link_path}
            className="mt-3 inline-block text-sm font-semibold text-pine-800 hover:underline"
          >
            {g.emergency.link_label}
          </Link>
        </div>
        <div className="rounded-md border border-pine-200 bg-white p-5">
          <h3 className="font-semibold text-pine-950">{g.license_note.title}</h3>
          <p className="mt-2 text-sm text-ink-700">{g.license_note.body}</p>
          <Link
            href={g.license_note.link_path}
            className="mt-3 inline-block text-sm font-semibold text-pine-800 hover:underline"
          >
            {g.license_note.link_label}
          </Link>
        </div>
      </div>
    </section>
  );
}
