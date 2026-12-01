import { cn } from '@/lib/cn';

/** Shimmer placeholder (cream to white to cream). Hidden from screen readers. */
export default function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn('skeleton rounded-md', className)} />;
}
