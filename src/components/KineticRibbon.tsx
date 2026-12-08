import { useEffect, useRef } from 'react';
import { scrollStore, subscribeScroll } from '../utils/scrollEngine';

const LANE_A = [
  'MANGOPOINT GIS // v17 CA + TREE GRAPH',
  'AGAPE-IIS // NEXT.JS 15 BIOMETRICS',
  'ZEJIOS CAFÉ POS // KOTLIN + QR PH',
  'GAMOTSEK OCR // ML KIT + TAGALOG TTS',
  'PILI BEACH // UTC+08:00 PROMO ENGINE',
  'OPENSOURCE // NTFY GO + OPPIA CI',
];

const LANE_B = [
  'PYTHON · FASTAPI · POSTGIS',
  'TYPESCRIPT · NEXT.JS 15 · REACT 19',
  'KOTLIN · ANDROID MVVM · SUPABASE',
  'FLUTTER · DART · ON-DEVICE ML KIT',
  'GO · PLAYWRIGHT E2E · DOCKER',
  'DEVOPS · TAILSCALE · CLOUDFLARED',
];

export function KineticRibbon() {
  const laneARef = useRef<HTMLDivElement | null>(null);
  const laneBRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let drift = 0;
    const unsub = subscribeScroll((snap) => {
      drift += 0.22 + Math.abs(snap.velocity) * 0.14;
      const offsetA = -((snap.y * 0.24 + drift) % 900);
      const offsetB = -900 + ((snap.y * 0.2 + drift * 0.8) % 900);
      if (laneARef.current) {
        laneARef.current.style.transform = `translate3d(${offsetA}px, 0, 0)`;
      }
      if (laneBRef.current) {
        laneBRef.current.style.transform = `translate3d(${offsetB}px, 0, 0)`;
      }
    });

    // Ensure initial render alignment
    const offsetInit = -(scrollStore.y * 0.24);
    if (laneARef.current) laneARef.current.style.transform = `translate3d(${offsetInit}px, 0, 0)`;

    return unsub;
  }, []);

  return (
    <div className="kinetic-ribbon" aria-hidden="true">
      <div className="ribbon-lane">
        <div ref={laneARef} className="ribbon-track">
          {[...LANE_A, ...LANE_A, ...LANE_A].map((item, idx) => (
            <span key={idx} className="ribbon-item">
              <span className="ribbon-diamond" />
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="ribbon-lane ribbon-lane-sub">
        <div ref={laneBRef} className="ribbon-track">
          {[...LANE_B, ...LANE_B, ...LANE_B].map((item, idx) => (
            <span key={idx} className="ribbon-item">
              <span className="ribbon-slash">//</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
