import { Phone } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { emergencyGuidance, formatEmergencyDate, telHref } from '@/lib/emergencyVets';
import { buttonClass } from '@/components/ui/Button';

export default function EmergencyGuidance() {
  const { when_to_go: when, poison_hotlines: hotlines } = emergencyGuidance;
  const checked = formatEmergencyDate(when.checked_date);

  return (
    <section className="space-y-10" aria-labelledby="when-to-go-heading">
      <div className="rounded-xl border border-line bg-white p-6 shadow-1">
        <h2 id="when-to-go-heading" className="font-display text-2xl font-bold text-pine-950">
          {when.title}
        </h2>
        <p className="mt-3 text-ink-700">{when.intro}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-800">
          {when.go_now_signs.map((sign) => (
            <li key={sign}>{sign}</li>
          ))}
        </ul>

        <h3 className="mt-8 text-lg font-semibold text-pine-950">What to bring</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-800">
          {when.what_to_bring.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3 className="mt-8 text-lg font-semibold text-pine-950">What not to do</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-800">
          {when.what_not_to_do.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-ink-600">
          Source:{' '}
          <a
            href={when.source_urls[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-pine-800 hover:underline"
          >
            {when.source_name}
          </a>
          {checked ? ` · Checked ${checked}` : ''}
        </p>
      </div>

      <div className="rounded-xl border border-line bg-white p-6 shadow-1" aria-labelledby="poison-heading">
        <h2 id="poison-heading" className="font-display text-2xl font-bold text-pine-950">
          Poison hotlines
        </h2>
        <p className="mt-3 text-ink-700">
          If you think your pet ate or touched something toxic, call a poison hotline or an emergency hospital. Fees
          below are what each official page stated on the checked date.
        </p>
        <ul className="mt-6 space-y-6">
          {hotlines.map((h) => (
            <li key={h.phone_digits} className="border-t border-line pt-6 first:border-t-0 first:pt-0">
              <h3 className="text-lg font-semibold text-pine-950">{h.name}</h3>
              <p className="mt-1 text-sm text-ink-600">{h.hours}</p>
              <p className="mt-2 text-ink-800">{h.fee_text}</p>
              {h.notes ? <p className="mt-1 text-sm text-ink-700">{h.notes}</p> : null}
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                <a href={telHref(h.phone_digits)} className={buttonClass('accent', 'md')}>
                  <Icon icon={Phone} size={20} />
                  Call {h.phone}
                </a>
                <a
                  href={h.official_source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-pine-800 hover:underline"
                >
                  {h.source_name}
                </a>
              </div>
              <p className="mt-2 text-xs text-ink-500">
                Checked {formatEmergencyDate(h.checked_date)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
