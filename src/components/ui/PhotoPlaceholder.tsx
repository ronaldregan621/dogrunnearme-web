import { cn } from '@/lib/cn';

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Illustrated stand in for a photo: pine-100 ground, dotted pattern, soft hills, a fence and trees.
 * The scene shifts a little per seed so a grid of cards does not repeat. It never shows a real park,
 * because we have no Westchester photos yet (CLAUDE.md rule 7).
 */
export default function PhotoPlaceholder({
  seed,
  label,
  className,
  variant = 'card',
}: {
  seed: string;
  label: string;
  className?: string;
  variant?: 'card' | 'wide';
}) {
  const h = hash(seed);
  const sunX = 70 + (h % 220);
  const sunY = 46 + ((h >> 4) % 26);
  const hillA = 150 + ((h >> 8) % 40);
  const hillB = 170 + ((h >> 12) % 30);
  const treeX = 40 + ((h >> 16) % 120);
  const tree2X = 250 + ((h >> 20) % 100);
  const pid = `dots-${h.toString(36)}`;
  const vb = variant === 'wide' ? '0 0 400 225' : '0 0 400 300';
  const H = variant === 'wide' ? 225 : 300;
  const base = H - 60;

  return (
    <svg
      viewBox={vb}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
      className={cn('block h-full w-full bg-pine-100', className)}
    >
      <defs>
        <pattern id={pid} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#2d6a4f" fillOpacity="0.14" />
        </pattern>
        <linearGradient id={`${pid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef8f0" />
          <stop offset="1" stopColor="#d8f3dc" />
        </linearGradient>
      </defs>
      <rect width="400" height={H} fill={`url(#${pid}-sky)`} />
      <rect width="400" height={H} fill={`url(#${pid})`} />
      <circle cx={sunX} cy={sunY} r="24" fill="#fde7b0" />
      <circle cx={sunX} cy={sunY} r="15" fill="#f8c95e" />
      <path d={`M0 ${base - 10} Q 110 ${base - hillA / 4} 220 ${base - 6} T 400 ${base - 18} V ${H} H 0 Z`} fill="#95d5b2" fillOpacity="0.55" />
      <path d={`M0 ${base + 14} Q 140 ${base - hillB / 6} 260 ${base + 10} T 400 ${base + 4} V ${H} H 0 Z`} fill="#95d5b2" />
      {/* Trees */}
      <g fill="#40916c">
        <circle cx={treeX} cy={base - 22} r="22" />
        <circle cx={treeX + 20} cy={base - 34} r="18" />
        <circle cx={tree2X} cy={base - 14} r="17" />
      </g>
      <g fill="#1b4332" fillOpacity="0.55">
        <rect x={treeX + 6} y={base - 8} width="5" height="26" rx="2" />
        <rect x={tree2X - 2} y={base} width="4" height="20" rx="2" />
      </g>
      {/* Fence */}
      <g stroke="#ffffff" strokeOpacity="0.9" strokeWidth="3" strokeLinecap="round">
        <line x1="0" y1={base + 26} x2="400" y2={base + 26} />
        <line x1="0" y1={base + 40} x2="400" y2={base + 40} />
      </g>
      <g fill="#ffffff" fillOpacity="0.95">
        {Array.from({ length: 11 }).map((_, i) => (
          <rect key={i} x={8 + i * 38} y={base + 16} width="5" height="34" rx="2" />
        ))}
      </g>
      {/* Ball */}
      <circle cx={180 + ((h >> 6) % 120)} cy={H - 16} r="7" fill="#f4b63f" stroke="#b7791f" strokeWidth="1.5" />
    </svg>
  );
}
