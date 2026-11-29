'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, m } from 'motion/react';
import { CircleAlert, LoaderCircle, Send } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'not_configured';

const CATEGORIES = [
  { value: 'groomer', label: 'Groomer' },
  { value: 'vet', label: 'Veterinarian' },
  { value: 'trainer', label: 'Trainer' },
  { value: 'daycare', label: 'Dog daycare or boarding' },
  { value: 'other', label: 'Something else' },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WEB = /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i;

const schema = z.object({
  name: z.string().trim().min(1, 'Please add your name.'),
  business: z.string().trim().min(1, 'Please add your business name.'),
  email: z.string().trim().min(1, 'Please add an email so we can reply.').refine((v) => EMAIL.test(v), 'That email address does not look right.'),
  phone: z.string().trim().max(40, 'That phone number is too long.'),
  category: z.string(),
  town: z.string(),
  website: z
    .string()
    .trim()
    .refine((v) => v === '' || WEB.test(v), 'Use a full web address that starts with https://'),
  message: z.string().trim().max(2000, 'Please keep the message under 2000 characters.'),
});

type Values = z.infer<typeof schema>;

const field =
  'mt-1.5 block min-h-12 w-full rounded-md border bg-white px-4 text-base text-ink-900 shadow-1 transition-[border-color,box-shadow] duration-150 placeholder:text-ink-500 focus:outline-none focus-visible:outline-none';
const fieldOk = 'border-line hover:border-pine-300 focus:border-pine-600 focus:shadow-[0_0_0_4px_rgba(45,106,79,.15)]';
const fieldBad = 'border-danger focus:shadow-[0_0_0_4px_rgba(194,65,12,.15)]';
const labelClass = 'block text-sm font-semibold text-ink-900';

function SuccessCheck() {
  return (
    <svg viewBox="0 0 52 52" className="h-14 w-14" aria-hidden="true">
      <m.circle
        cx="26"
        cy="26"
        r="24"
        fill="none"
        stroke="#40916c"
        strokeWidth="3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5 }}
      />
      <m.path
        d="M15 27l7 7 15-16"
        fill="none"
        stroke="#24573f"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, delay: 0.4 }}
      />
    </svg>
  );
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
    defaultValues: { name: '', business: '', email: '', phone: '', category: 'groomer', town: '', website: '', message: '' },
  });

  async function send() {
    if (!endpoint) {
      setStatus('not_configured');
      return;
    }
    setStatus('sending');
    try {
      // FormData from the form itself, so the spam trap and subject line go along with the fields.
      const res = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(formRef.current ?? undefined),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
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
        <CircleAlert className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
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
      className="rounded-xl border border-line bg-white p-6 shadow-4 md:p-8"
    >
      <h2 id={`${id}-title`} className="text-h2">
        Send us a sponsor inquiry
      </h2>
      <p className="mt-2 text-sm text-ink-500">Fields marked required must be filled in. We reply by email.</p>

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
          <label htmlFor={`${id}-name`} className={labelClass}>
            Your name (required)
          </label>
          <input id={`${id}-name`} type="text" required autoComplete="name" className={cn(field, errors.name ? fieldBad : fieldOk)} {...aria('name')} {...register('name')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor={`${id}-business`} className={labelClass}>
            Business name (required)
          </label>
          <input id={`${id}-business`} type="text" required autoComplete="organization" className={cn(field, errors.business ? fieldBad : fieldOk)} {...aria('business')} {...register('business')} />
          {err('business')}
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
            Phone (optional)
          </label>
          <input id={`${id}-phone`} type="tel" autoComplete="tel" className={cn(field, errors.phone ? fieldBad : fieldOk)} {...aria('phone')} {...register('phone')} />
          {err('phone')}
        </div>
        <div>
          <label htmlFor={`${id}-category`} className={labelClass}>
            Type of business
          </label>
          <select id={`${id}-category`} className={cn(field, fieldOk)} {...register('category')}>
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
          <select id={`${id}-town`} className={cn(field, fieldOk)} {...register('town')}>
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
          <input id={`${id}-website`} type="url" inputMode="url" placeholder="https://" className={cn(field, errors.website ? fieldBad : fieldOk)} {...aria('website')} {...register('website')} />
          {err('website')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className={labelClass}>
            Anything else we should know (optional)
          </label>
          <textarea id={`${id}-message`} rows={4} className={cn(field, 'py-3', errors.message ? fieldBad : fieldOk)} {...aria('message')} {...register('message')} />
          {err('message')}
        </div>
      </div>

      {/* Spam trap for bots. Hidden from people and screen readers. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${id}-gotcha`}>Leave this empty</label>
        <input id={`${id}-gotcha`} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="_subject" value="DogRunNearMe sponsor inquiry" />

      <div className={cn('mt-7 flex flex-wrap items-center gap-4', status === 'sent' && 'hidden')}>
        <button type="submit" disabled={status === 'sending'} className={buttonClass('primary', 'lg')}>
          {status === 'sending' ? (
            <LoaderCircle className="h-5 w-5 animate-spin" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Send className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          )}
          {status === 'sending' ? 'Sending' : 'Send inquiry'}
        </button>
        {Object.keys(errors).length > 0 ? (
          <p className="text-sm font-medium text-danger">Please fix the fields marked above.</p>
        ) : null}
      </div>

      <div aria-live="polite" className="text-ink-700 [&>p]:mt-4 [&>p]:rounded-md [&>p]:px-4 [&>p]:py-3">
        {status === 'error' ? (
          <p className="bg-[#fff6f1] ring-1 ring-inset ring-[#f6c4ab]">
            Something went wrong and your inquiry did not send. Please try again, or email us at {mail}.
          </p>
        ) : null}
        {status === 'not_configured' ? (
          <p data-form-not-configured className="bg-sun-100 ring-1 ring-inset ring-sun-200">
            Our inquiry form is not switched on yet, so nothing was sent. Please email us at {mail} with your business name
            and town, and we will reply.
          </p>
        ) : null}
      </div>
    </form>
  );
}
