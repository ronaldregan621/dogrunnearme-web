import { formatRestaurantDate, restaurantPatioGuidance } from '@/lib/dogFriendlyRestaurants';

export default function PatioRulesGuidance() {
  const section = restaurantPatioGuidance.patio_rules;
  const checked = formatRestaurantDate(section.checked_date);

  return (
    <section aria-labelledby="patio-rules-heading" className="rounded-xl border border-line bg-white p-6 shadow-1">
      <h2 id="patio-rules-heading" className="font-display text-2xl font-bold text-pine-950">
        {section.title}
      </h2>
      <p className="mt-3 text-ink-700">{section.intro}</p>

      <div className="mt-6 space-y-6">
        <div>
          <h3 className="font-display text-xl font-bold text-pine-950">{section.new_york.title}</h3>
          <p className="mt-2 text-ink-700">{section.new_york.body}</p>
          <p className="mt-3 text-sm text-ink-600">
            Sources:{' '}
            <a
              href={section.new_york.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pine-800 hover:underline"
            >
              {section.new_york.source_name}
            </a>
            {' · '}
            <a
              href={section.new_york.law_source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pine-800 hover:underline"
            >
              {section.new_york.law_source_name}
            </a>
          </p>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold text-pine-950">{section.connecticut.title}</h3>
          <p className="mt-2 text-ink-700">{section.connecticut.body}</p>
          <p className="mt-3 text-sm text-ink-600">
            Sources:{' '}
            <a
              href={section.connecticut.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pine-800 hover:underline"
            >
              {section.connecticut.source_name}
            </a>
            {' · '}
            <a
              href={section.connecticut.regs_source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pine-800 hover:underline"
            >
              {section.connecticut.regs_source_name}
            </a>
          </p>
        </div>
      </div>

      <h3 className="mt-6 font-display text-xl font-bold text-pine-950">Before you go</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-800">
        {section.ask_about.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {checked ? <p className="mt-4 text-sm text-ink-600">Checked {checked}.</p> : null}
    </section>
  );
}
