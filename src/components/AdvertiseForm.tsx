'use client';

import { useId, useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'not_configured';

const CATEGORIES = [
  { value: 'groomer', label: 'Groomer' },
  { value: 'vet', label: 'Veterinarian' },
  { value: 'trainer', label: 'Trainer' },
  { value: 'daycare', label: 'Dog daycare or boarding' },
  { value: 'other', label: 'Something else' },
];

const field =
  'mt-1 block min-h-12 w-full rounded-xl border-2 border-[var(--wc-line)] bg-white px-4 text-base text-[var(--wc-ink)] focus:border-[var(--wc-green)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--wc-green)]/20';
const labelClass = 'block font-semibold text-[var(--wc-ink)]';

export default function AdvertiseForm({
  endpoint,
  contactEmail,
  towns,
}: {
  endpoint: string | null;
  contactEmail: string;
  towns: { name: string; slug: string }[];
}) {
  const id = useId();
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!endpoint) {
      setStatus('not_configured');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(e.currentTarget),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('sent');
        e.currentTarget.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const mail = (
    <a href={`mailto:${contactEmail}?subject=${encodeURIComponent('Sponsor inquiry')}`} className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">
      {contactEmail}
    </a>
  );

  return (
    <form
      onSubmit={onSubmit}
      action={endpoint || undefined}
      method="POST"
      aria-labelledby={`${id}-title`}
      data-formspree-configured={endpoint ? 'yes' : 'no'}
      className="rounded-2xl border border-[var(--wc-line)] bg-white p-6 shadow-sm"
    >
      <h2 id={`${id}-title`} className="font-display text-2xl text-[var(--wc-ink)]">
        Send us a sponsor inquiry
      </h2>
      <p className="mt-1 text-sm text-[var(--wc-muted)]">Fields marked required must be filled in. We reply by email.</p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Your name (required)
          </label>
          <input id={`${id}-name`} name="name" type="text" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-business`} className={labelClass}>
            Business name (required)
          </label>
          <input id={`${id}-business`} name="business" type="text" required autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email (required)
          </label>
          <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={labelClass}>
            Phone (optional)
          </label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-category`} className={labelClass}>
            Type of business
          </label>
          <select id={`${id}-category`} name="category" defaultValue="groomer" className={field}>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-town`} className={labelClass}>
            Town you want to appear in
          </label>
          <select id={`${id}-town`} name="town" defaultValue="" className={field}>
            <option value="">Not sure yet</option>
            {towns.map((t) => (
              <option key={t.slug} value={t.name}>
                {t.name}
              </option>
            ))}
            <option value="New York City">New York City</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-website`} className={labelClass}>
            Website (optional)
          </label>
          <input id={`${id}-website`} name="website" type="url" inputMode="url" placeholder="https://" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className={labelClass}>
            Anything else we should know (optional)
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={4}
            className={`${field} py-3`}
          />
        </div>
      </div>

      {/* Spam trap for bots. Hidden from people and screen readers. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${id}-gotcha`}>Leave this empty</label>
        <input id={`${id}-gotcha`} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="_subject" value="DogRunNearMe sponsor inquiry" />

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 min-h-12 rounded-xl bg-[var(--wc-green)] px-6 font-semibold text-white transition hover:bg-[var(--wc-green-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green-dark)] disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending' : 'Send inquiry'}
      </button>

      <div aria-live="polite" className="mt-4 text-[var(--wc-body)]">
        {status === 'sent' ? <p>Thanks. Your inquiry is in, and we will reply by email.</p> : null}
        {status === 'error' ? <p>Something went wrong and your inquiry did not send. Please try again, or email us at {mail}.</p> : null}
        {status === 'not_configured' ? (
          <p data-form-not-configured>
            Our inquiry form is not switched on yet, so nothing was sent. Please email us at {mail} with your business name
            and town, and we will reply.
          </p>
        ) : null}
      </div>
    </form>
  );
}
