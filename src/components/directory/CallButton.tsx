import { Phone } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { buttonClass } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

/** Large tap-to-call control for phone-first directory pages. */
export default function CallButton({
  phone,
  phoneDigits,
  label,
  className,
  size = 'lg',
}: {
  phone: string;
  phoneDigits: string;
  label?: string;
  className?: string;
  size?: 'md' | 'lg';
}) {
  const digits = phoneDigits.replace(/\D/g, '');
  return (
    <a
      href={`tel:+1${digits}`}
      className={cn(buttonClass('accent', size, 'w-full sm:w-auto'), className)}
      data-call-button
    >
      <Icon icon={Phone} size={size === 'lg' ? 24 : 20} />
      <span className="flex flex-col items-start leading-tight">
        <span>{label ?? 'Call now'}</span>
        <span className="text-sm font-semibold opacity-90">{phone}</span>
      </span>
    </a>
  );
}
