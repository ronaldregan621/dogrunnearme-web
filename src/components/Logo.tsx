import { PawPrint } from 'lucide-react';
import { cn } from '@/lib/cn';
import Icon from '@/components/ui/Icon';

/** Wordmark: Fraunces 700 with a small sun paw mark. */
export default function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className="grid h-8 w-8 place-items-center rounded-full bg-sun-500 text-pine-900 shadow-[inset_0_-2px_0_rgba(183,121,31,.35)]"
      >
        <Icon icon={PawPrint} size={20} />
      </span>
      <span className={cn('font-display text-[1.35rem] font-bold tracking-[-0.01em]', tone === 'dark' ? 'text-pine-800' : 'text-white')}>
        DogRunNearMe
      </span>
    </span>
  );
}
