import { cn } from '@/lib/cn';

/** B2 Direct Gold Paw on pine squircle + Fraunces wordmark (DogRun bold, NearMe medium). */
function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={32}
      height={32}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M 23.33 0 L 40.67 0 C 56.8 0 64 7.2 64 23.33 L 64 40.67 C 64 56.8 56.8 64 40.67 64 L 23.33 64 C 7.2 64 0 56.8 0 40.67 L 0 23.33 C 0 7.2 7.2 0 23.33 0 Z"
        fill="#1B4332"
      />
      <g fill="#F4B63F">
        <path
          d="M 0 -6.92 C 3.25 -6.92 5.88 -3.81 5.44 0.35 C 4.62 4.29 2.6 6.92 0 6.92 C -2.6 6.92 -4.62 4.29 -5.44 0.35 C -5.88 -3.81 -3.25 -6.92 0 -6.92 Z"
          transform="translate(14.81 32.23) rotate(-27)"
        />
        <path
          d="M 0 -7.6 C 3.33 -7.6 6.03 -4.18 5.57 0.38 C 4.74 4.71 2.67 7.6 0 7.6 C -2.67 7.6 -4.74 4.71 -5.57 0.38 C -6.03 -4.18 -3.33 -7.6 0 -7.6 Z"
          transform="translate(25.08 20.59) rotate(-9)"
        />
        <path
          d="M 0 -7.6 C 3.33 -7.6 6.03 -4.18 5.57 0.38 C 4.74 4.71 2.67 7.6 0 7.6 C -2.67 7.6 -4.74 4.71 -5.57 0.38 C -6.03 -4.18 -3.33 -7.6 0 -7.6 Z"
          transform="translate(38.92 20.59) rotate(9)"
        />
        <path
          d="M 0 -6.92 C 3.25 -6.92 5.88 -3.81 5.44 0.35 C 4.62 4.29 2.6 6.92 0 6.92 C -2.6 6.92 -4.62 4.29 -5.44 0.35 C -5.88 -3.81 -3.25 -6.92 0 -6.92 Z"
          transform="translate(49.19 32.23) rotate(27)"
        />
        <path d="M 32 31.07 C 36.52 31.07 39.12 34.91 43.78 38.47 C 47.07 40.93 47.62 45.87 44.6 49.02 C 41.86 51.76 37.75 50.8 35.01 49.29 C 33.51 48.47 32.69 48.19 32 48.19 C 31.32 48.19 30.49 48.47 28.99 49.29 C 26.25 50.8 22.14 51.76 19.4 49.02 C 16.38 45.87 16.93 40.93 20.22 38.47 C 24.88 34.91 27.48 31.07 32 31.07 Z" />
      </g>
    </svg>
  );
}

export default function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const dogRunClass = tone === 'dark' ? 'text-pine-800' : 'text-cream';
  const nearMeClass = tone === 'dark' ? 'text-pine-600' : 'text-pine-300';

  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark className="h-8 w-8 shrink-0" />
      <span className="font-display text-[1.35rem] leading-none tracking-[-0.01em]">
        <span className={cn('font-bold', dogRunClass)}>DogRun</span>
        <span className={cn('font-medium', nearMeClass)}>NearMe</span>
      </span>
    </span>
  );
}
