import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'accent' | 'ghost' | 'outline' | 'light';
export type ButtonSize = 'sm' | 'md' | 'lg';

const base =
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-semibold transition-[transform,box-shadow,background-color,color,border-color] duration-[250ms] ease-out-expo motion-lift hover:-translate-y-px active:translate-y-0 active:scale-[.98] disabled:pointer-events-none disabled:opacity-60';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-pine-700 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.18),var(--shadow-1)] hover:bg-pine-800 hover:shadow-[inset_0_1px_0_rgba(255,255,255,.18),var(--shadow-2)]',
  accent:
    'on-sun bg-sun-500 text-pine-900 shadow-[inset_0_1px_0_rgba(255,255,255,.35),var(--shadow-1)] hover:bg-sun-400 hover:shadow-sun',
  ghost: 'bg-transparent text-pine-700 hover:bg-pine-50',
  outline: 'border border-line bg-white text-ink-900 shadow-1 hover:border-pine-300 hover:bg-pine-50',
  light: 'bg-white text-pine-800 shadow-2 hover:shadow-3',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-11 rounded-md px-4 text-sm',
  md: 'min-h-12 rounded-md px-5 text-[0.95rem]',
  lg: 'min-h-14 rounded-md px-7 text-base',
};

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string): string {
  return cn(base, variants[variant], sizes[size], className);
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; className?: string; children: ReactNode };

export function Button({ variant, size, className, children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

/** A link styled as a button. Internal paths use next/link; http(s) and mailto use a plain anchor. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...rest
}: Common & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const cls = buttonClass(variant, size, className);
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
