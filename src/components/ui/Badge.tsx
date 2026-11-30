import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import Icon from './Icon';
import { ICONS } from './icons';

export type BadgeVariant = 'green' | 'sun' | 'neutral' | 'verified' | 'danger' | 'solid';

const variants: Record<BadgeVariant, string> = {
  green: 'bg-pine-100 text-pine-800',
  sun: 'bg-sun-100 text-sun-800 ring-1 ring-inset ring-sun-200',
  neutral: 'bg-cream text-ink-700 ring-1 ring-inset ring-line',
  verified: 'bg-pine-50 text-pine-700 ring-1 ring-inset ring-pine-100',
  danger: 'bg-[#fff1ea] text-danger ring-1 ring-inset ring-[#fbd5c3]',
  solid: 'bg-white/95 text-ink-900 shadow-1 backdrop-blur-sm',
};

export default function Badge({
  variant = 'green',
  icon,
  className,
  children,
}: {
  variant?: BadgeVariant;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-semibold leading-none',
        (variant === 'verified' || icon) && 'pl-2',
        variants[variant],
        className,
      )}
    >
      {variant === 'verified' && !icon ? <Icon icon={ICONS.verified} size={16} /> : icon}
      {children}
    </span>
  );
}
