import { cn } from '@/lib/cn';

// Neutral illustration used in place of photos. Westchester has no photos yet, so this never shows a real park.
// Wide scene: sky, sun, layered hills, trees, a fenced run, a gate and a ball.
export default function RunIllustration({
  className = '',
  label = 'Illustration of a fenced dog run with trees and a ball',
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg viewBox="0 0 1200 675" role="img" aria-label={label} className={cn('block', className)} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="ri-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4d6" />
          <stop offset="0.55" stopColor="#eef8f0" />
          <stop offset="1" stopColor="#d8f3dc" />
        </linearGradient>
        <pattern id="ri-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#2d6a4f" fillOpacity="0.1" />
        </pattern>
        <radialGradient id="ri-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f8c95e" />
          <stop offset="0.6" stopColor="#f4b63f" />
          <stop offset="1" stopColor="#f4b63f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="675" fill="url(#ri-sky)" />
      <rect width="1200" height="675" fill="url(#ri-dots)" />
      <circle cx="930" cy="150" r="120" fill="url(#ri-sun)" opacity="0.55" />
      <circle cx="930" cy="150" r="54" fill="#f8c95e" />
      <path d="M0 400 Q 220 300 460 380 T 900 360 T 1200 330 V675 H0Z" fill="#95d5b2" fillOpacity="0.5" />
      <path d="M0 460 Q 260 380 560 450 T 1200 420 V675 H0Z" fill="#95d5b2" fillOpacity="0.8" />
      <path d="M0 520 Q 300 470 640 510 T 1200 500 V675 H0Z" fill="#d8f3dc" />
      {/* Tree line */}
      <g fill="#40916c">
        <circle cx="120" cy="380" r="62" />
        <circle cx="190" cy="350" r="52" />
        <circle cx="250" cy="392" r="44" />
        <circle cx="1040" cy="380" r="56" />
        <circle cx="1100" cy="352" r="46" />
      </g>
      <g fill="#2d6a4f">
        <circle cx="160" cy="410" r="40" />
        <circle cx="1070" cy="408" r="38" />
      </g>
      <g fill="#1b4332" fillOpacity="0.6">
        <rect x="150" y="420" width="12" height="70" rx="5" />
        <rect x="1064" y="420" width="11" height="62" rx="5" />
      </g>
      {/* Fence */}
      <g stroke="#ffffff" strokeWidth="6" strokeLinecap="round">
        <line x1="40" y1="540" x2="1160" y2="540" />
        <line x1="40" y1="580" x2="1160" y2="580" />
      </g>
      <g fill="#ffffff">
        {Array.from({ length: 24 }).map((_, i) => (
          <rect key={i} x={40 + i * 48} y={516} width="9" height="88" rx="4" />
        ))}
      </g>
      {/* Gate */}
      <g stroke="#24573f" strokeWidth="5" fill="none" strokeLinecap="round">
        <rect x="560" y="508" width="96" height="100" rx="8" />
        <line x1="560" y1="558" x2="656" y2="558" />
      </g>
      {/* Ball */}
      <circle cx="760" cy="630" r="17" fill="#f4b63f" stroke="#b7791f" strokeWidth="3" />
      <path d="M746 622 Q760 632 774 622" stroke="#ffffff" strokeWidth="2.5" fill="none" />
    </svg>
  );
}
