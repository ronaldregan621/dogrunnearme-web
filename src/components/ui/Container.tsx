import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export default function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-5 md:px-8', className)}>{children}</div>;
}

/** White card: 1px line border, shadow-2, radius-lg. */
export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('rounded-lg border border-line bg-white shadow-2', className)}>{children}</div>;
}
