import { ImageResponse } from 'next/og';

// Site wide share card in the DESIGN.md palette. Shapes and type only: no photo of any park (CLAUDE.md rule 7).
export const alt = 'DogRunNearMe: find a dog run near you in Westchester County and New York City';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const C = {
  pine900: '#123524',
  pine700: '#24573F',
  pine100: '#D8F3DC',
  pine50: '#EEF8F0',
  sun500: '#F4B63F',
  sun200: '#FDE7B0',
  cream: '#FBF8F1',
  ink700: '#3B4038',
};

/** A simple paw built from circles: one pad and four toes. */
function Paw({ color, scale = 1 }: { color: string; scale?: number }) {
  const s = (n: number) => `${n * scale}px`;
  const toe = (left: number, top: number, d: number) => (
    <div style={{ position: 'absolute', left: s(left), top: s(top), width: s(d), height: s(d * 1.2), borderRadius: '50%', background: color }} />
  );
  return (
    <div style={{ position: 'relative', width: s(64), height: s(64), display: 'flex' }}>
      {toe(2, 18, 13)}
      {toe(16, 4, 14)}
      {toe(34, 4, 14)}
      {toe(49, 18, 13)}
      <div style={{ position: 'absolute', left: s(15), top: s(30), width: s(34), height: s(30), borderRadius: '50%', background: color }} />
    </div>
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: C.cream, overflow: 'hidden' }}>
        {/* Soft background blobs, as in the site hero */}
        <div style={{ position: 'absolute', right: -120, top: -140, width: 520, height: 520, borderRadius: '50%', background: C.sun200, display: 'flex' }} />
        <div style={{ position: 'absolute', left: -160, bottom: -200, width: 480, height: 480, borderRadius: '50%', background: C.pine50, display: 'flex' }} />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 76, height: 76, borderRadius: 38, background: C.sun500, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Paw color={C.pine900} scale={0.72} />
            </div>
            <div style={{ fontSize: 46, fontWeight: 700, color: C.pine700, letterSpacing: -1 }}>DogRunNearMe</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 860 }}>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 4, color: C.pine700, textTransform: 'uppercase' }}>
              Westchester County, NY
            </div>
            <div style={{ fontSize: 80, fontWeight: 700, color: C.pine900, lineHeight: 1.05, letterSpacing: -2, marginTop: 16 }}>
              Find the best dog run near you
            </div>
            <div style={{ fontSize: 32, color: C.ink700, marginTop: 24, lineHeight: 1.35, maxWidth: 780 }}>
              Hours, permits, small dog areas and directions for every run, plus New York City.
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', height: 14, width: 220, borderRadius: 7, background: C.pine700 }} />
            <div style={{ display: 'flex', height: 14, width: 64, borderRadius: 7, background: C.sun500 }} />
            <div style={{ fontSize: 26, color: C.pine700, fontWeight: 600, marginLeft: 12 }}>dogrunnearme.com</div>
          </div>
        </div>

        <div style={{ position: 'absolute', right: 64, bottom: 56, display: 'flex', opacity: 0.9 }}>
          <Paw color={C.pine100} scale={2.8} />
        </div>
      </div>
    ),
    size,
  );
}
