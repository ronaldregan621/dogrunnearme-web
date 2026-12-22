import { MapPinned } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { buttonClass } from '@/components/ui/Button';
import CallButton from '@/components/directory/CallButton';
import { cn } from '@/lib/cn';

export default function PhoneFirstActions({
  phone,
  phoneDigits,
  directionsUrl,
  className,
}: {
  phone: string;
  phoneDigits: string;
  directionsUrl?: string | null;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch', className)}>
      <CallButton phone={phone} phoneDigits={phoneDigits} />
      {directionsUrl ? (
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass('primary', 'lg', 'w-full sm:w-auto')}
          data-directions-link
        >
          <Icon icon={MapPinned} size={24} />
          Get directions
        </a>
      ) : null}
    </div>
  );
}
