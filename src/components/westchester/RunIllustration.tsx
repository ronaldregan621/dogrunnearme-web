// Neutral illustration used in place of photos. Westchester has no photos yet,
// so this never shows a real park.
export default function RunIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 220"
      role="img"
      aria-label="Illustration of a fenced dog run with trees and a ball"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="640" height="220" fill="var(--wc-green-soft)" />
      <circle cx="560" cy="52" r="26" fill="var(--wc-sun)" />
      <path d="M0 170 Q160 140 320 165 T640 160 V220 H0 Z" fill="#cfe6d2" />
      <g fill="var(--wc-green)">
        <circle cx="90" cy="110" r="34" />
        <circle cx="130" cy="96" r="28" />
        <circle cx="500" cy="118" r="30" />
      </g>
      <g fill="#7a5a3a">
        <rect x="104" y="128" width="8" height="40" />
        <rect x="496" y="140" width="8" height="30" />
      </g>
      <g stroke="#8a9a8d" strokeWidth="4">
        <line x1="40" y1="150" x2="600" y2="150" />
        <line x1="40" y1="172" x2="600" y2="172" />
      </g>
      <g fill="#8a9a8d">
        {Array.from({ length: 15 }).map((_, i) => (
          <rect key={i} x={40 + i * 40} y="138" width="5" height="44" rx="2" />
        ))}
      </g>
      <circle cx="330" cy="196" r="9" fill="var(--wc-sun)" stroke="#b88a00" strokeWidth="2" />
    </svg>
  );
}
