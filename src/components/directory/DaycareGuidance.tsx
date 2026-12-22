import { dogDaycareGuidance, formatDaycareDate } from '@/lib/dogDaycare';

type SectionKey = 'daycare' | 'boarding' | 'training';

export default function DaycareGuidance({
  sections = ['daycare', 'boarding', 'training'],
}: {
  sections?: SectionKey[];
}) {
  return (
    <div className="space-y-6">
      {sections.map((key) => {
        const section = dogDaycareGuidance[key];
        const checked = formatDaycareDate(section.checked_date);
        return (
          <section
            key={key}
            aria-labelledby={`daycare-guidance-${key}`}
            className="rounded-xl border border-line bg-white p-6 shadow-1"
          >
            <h2 id={`daycare-guidance-${key}`} className="font-display text-2xl font-bold text-pine-950">
              {section.title}
            </h2>
            <p className="mt-3 text-ink-700">{section.intro}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-800">
              {section.ask_about.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-600">
              Source:{' '}
              <a
                href={section.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-pine-800 hover:underline"
              >
                {section.source_name}
              </a>
              {checked ? ` · Checked ${checked}` : ''}
            </p>
          </section>
        );
      })}
    </div>
  );
}
