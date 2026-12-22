'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, m } from 'motion/react';
import { Check, CircleAlert, LoaderCircle, Send } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { IconTile } from '@/components/ui/FeatureBadge';
import { useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';
import { trackSponsorInquirySubmit } from '@/lib/analytics';

export const SPONSOR_TIERS = [
  { value: 'town-spotlight', label: 'Town Spotlight', price: '$99/mo' },
  { value: 'featured-partner', label: 'Featured Partner', price: '$149/mo' },
  { value: 'exclusive-town', label: 'Exclusive Town Sponsor', price: '$199/mo' },
] as const;

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'mailto';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const schema = z.object({
  business: z.string().trim().min(1, 'Please add your business name.'),
  name: z.string().trim().min(1, 'Please add your contact name.'),
  email: z.string().trim().min(1, 'Please add an email so we can reply.').refine((v) => EMAIL.test(v), 'That email address does not look right.'),
  phone: z.string().trim().min(1, 'Please add a phone number.').max(40, 'That phone number is too long.'),
  town: z.string().trim().min(1, 'Please choose a town.'),
  tier: z.string().trim().min(1, 'Please choose a sponsor tier.'),
});

type Values = z.infer<typeof schema>;

const field =
  'mt-1.5 block min-h-12 w-full rounded-md border bg-white px-4 text-base text-ink-900 shadow-1 transition-[border-color,box-shadow] duration-150 placeholder:text-ink-500 focus:outline-none focus-visible:outline-none';
const fieldOk = 'border-line hover:border-pine-300 focus:border-pine-600 focus:shadow-[0_0_0_4px_rgba(45,106,79,.15)]';
const fieldBad = 'border-danger focus:shadow-[0_0_0_4px_rgba(194,65,12,.15)]';
const labelClass = 'block text-sm font-semibold text-ink-900';

function SuccessCheck() {
  return (
    <m.span
      className="inline-flex"
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <IconTile icon={Check} tone="pine" size="lg" />
    </m.span>
  );
}

function buildMailto(contactEmail: string, values: Values) {
  const tier = SPONSOR_TIERS.find((t) => t.value === values.tier);
  const tierLabel = tier ? `${tier.label} (${tier.price})` : values.tier;
  const subject = `Sponsor inquiry: ${values.business} in ${values.town}`;
  const body = [
    `Business name: ${values.business}`,
    `Contact name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Town: ${values.town}`,
    `Tier: ${tierLabel}`,
  ].join('\n');
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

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
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { business: '', name: '', email: '', phone: '', town: '', tier: 'town-spotlight' },
  });

  async function send(values: Values) {
    // One line switch: when FORMSPREE_ENDPOINT is a real URL, POST; otherwise open mailto.
    // mailto: we cannot know if the email was sent, so fire at the honest point (mail client opened).
    // Never send names, emails, phone numbers, or message text to analytics.
    if (!endpoint) {
      trackSponsorInquirySubmit('mailto');
      window.location.href = buildMailto(contactEmail, values);
      setStatus('mailto');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(formRef.current ?? undefined),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        trackSponsorInquirySubmit('formspree');
        setStatus('sent');
        reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const mail = (
    <a href={`mailto:${contactEmail}?subject=${encodeURIComponent('Sponsor inquiry')}`} className="font-semibold text-pine-700 underline underline-offset-4">
      {contactEmail}
    </a>
  );

  const err = (k: keyof Values) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-danger">
        <Icon icon={CircleAlert} size={16} />
        {errors[k]?.message}
      </p>
    ) : null;
  const aria = (k: keyof Values) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${id}-${k}-err` : undefined,
  });

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit(send)}
      action={endpoint || undefined}
      method="POST"
      noValidate
      aria-labelledby={`${id}-title`}
      data-formspree-configured={endpoint ? 'yes' : 'no'}
      data-form-mode={endpoint ? 'formspree' : 'mailto'}
      className="rounded-xl border border-line bg-white p-6 shadow-4 md:p-8"
    >
      <h2 id={`${id}-title`} className="text-h2">
        Send us a sponsor inquiry
      </h2>
      <p className="mt-2 text-sm text-ink-500">
        Fields marked required must be filled in. When the form endpoint is not configured, submit opens an email to{' '}
        {contactEmail}.
      </p>

      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <m.div
            key="sent"
            role="status"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 flex flex-col items-center rounded-lg bg-pine-50 px-6 py-10 text-center ring-1 ring-inset ring-pine-100"
          >
            <SuccessCheck />
            <p className="mt-4 font-display text-2xl font-bold text-pine-900">Thanks. Your inquiry is in.</p>
            <p className="mt-1 text-ink-700">We will reply by email.</p>
            <button type="button" onClick={() => setStatus('idle')} className={buttonClass('ghost', 'sm', 'mt-4')}>
              Send another inquiry
            </button>
          </m.div>
        ) : null}
      </AnimatePresence>

      <div className={cn('mt-6 grid gap-5 sm:grid-cols-2', status === 'sent' && 'hidden')}>
        <div>
          <label htmlFor={`${id}-business`} className={labelClass}>
            Business name (required)
          </label>
          <input
            id={`${id}-business`}
            type="text"
            required
            autoComplete="organization"
            className={cn(field, errors.business ? fieldBad : fieldOk)}
            {...aria('business')}
            {...register('business')}
          />
          {err('business')}
        </div>
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Contact name (required)
          </label>
          <input id={`${id}-name`} type="text" required autoComplete="name" className={cn(field, errors.name ? fieldBad : fieldOk)} {...aria('name')} {...register('name')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email (required)
          </label>
          <input id={`${id}-email`} type="email" required autoComplete="email" className={cn(field, errors.email ? fieldBad : fieldOk)} {...aria('email')} {...register('email')} />
          {err('email')}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={labelClass}>
            Phone (required)
          </label>
          <input id={`${id}-phone`} type="tel" required autoComplete="tel" className={cn(field, errors.phone ? fieldBad : fieldOk)} {...aria('phone')} {...register('phone')} />
          {err('phone')}
        </div>
        <div>
          <label htmlFor={`${id}-town`} className={labelClass}>
            Town (required)
          </label>
          <select id={`${id}-town`} required className={cn(field, errors.town ? fieldBad : fieldOk)} {...aria('town')} {...register('town')}>
            <option value="">Select a town</option>
            {towns.map((t) => (
              <option key={t.slug} value={t.name}>
                {t.name}
              </option>
            ))}
          </select>
          {err('town')}
        </div>
        <div>
          <label htmlFor={`${id}-tier`} className={labelClass}>
            Sponsor tier (required)
          </label>
          <select id={`${id}-tier`} required className={cn(field, errors.tier ? fieldBad : fieldOk)} {...aria('tier')} {...register('tier')}>
            {SPONSOR_TIERS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label} ({t.price})
              </option>
            ))}
          </select>
          {err('tier')}
        </div>
      </div>

      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${id}-gotcha`}>Leave this empty</label>
        <input id={`${id}-gotcha`} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="_subject" value="DogRunNearMe sponsor inquiry" />

      <div className={cn('mt-7 flex flex-wrap items-center gap-4', status === 'sent' && 'hidden')}>
        <button type="submit" disabled={status === 'sending'} className={buttonClass('primary', 'lg')}>
          {status === 'sending' ? <Icon icon={LoaderCircle} size={20} className="animate-spin" /> : <Icon icon={Send} size={20} />}
          {status === 'sending' ? 'Sending' : endpoint ? 'Send inquiry' : 'Email inquiry'}
        </button>
        {Object.keys(errors).length > 0 ? <p className="text-sm font-medium text-danger">Please fix the fields marked above.</p> : null}
      </div>

      <div aria-live="polite" className="text-ink-700 [&>p]:mt-4 [&>p]:rounded-md [&>p]:px-4 [&>p]:py-3">
        {status === 'error' ? (
          <p className="bg-[#fff6f1] ring-1 ring-inset ring-[#f6c4ab]">
            Something went wrong and your inquiry did not send. Please try again, or email us at {mail}.
          </p>
        ) : null}
        {status === 'mailto' ? (
          <p data-form-mailto className="bg-sun-100 ring-1 ring-inset ring-sun-200">
            Your email app should open with a prefilled message to {mail}. If it did not, use that address and include your
            business name, town and preferred tier.
          </p>
        ) : null}
      </div>

    </form>
  );
}
