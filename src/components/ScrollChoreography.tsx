import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ENGINEERING_TIMELINE } from '../data/portfolioData';
import { subscribeScroll } from '../utils/scrollEngine';

interface ScrollRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function ScrollReveal({ children, delayMs = 0, className = '' }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------
   Scroll-Driven Interactive Timeline Beam
   ---------------------------------------------------------- */

export function ScrollTimeline() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [beamProgress, setBeamProgress] = useState(0);

  useEffect(() => {
    const computeProgress = () => {
      const el = railRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Progress reaches 1 as bottom of timeline passes 62% viewport height
      const start = vh * 0.78;
      const total = rect.height;
      const traveled = start - rect.top;
      const p = Math.min(1, Math.max(0, traveled / Math.max(total, 1)));
      setBeamProgress(p);
    };

    computeProgress();
    const unsub = subscribeScroll(() => computeProgress());
    window.addEventListener('resize', computeProgress);
    return () => {
      unsub();
      window.removeEventListener('resize', computeProgress);
    };
  }, []);

  return (
    <div ref={railRef} className="timeline-rail">
      <div className="timeline-beam-track" aria-hidden="true">
        <div
          className="timeline-beam-fill"
          style={{ height: `${(beamProgress * 100).toFixed(2)}%` }}
        />
      </div>

      {ENGINEERING_TIMELINE.map((entry, idx) => {
        const threshold = idx / Math.max(ENGINEERING_TIMELINE.length - 0.35, 1);
        const lit = beamProgress >= threshold;

        return (
          <div key={entry.period} className={`timeline-node ${lit ? 'is-lit' : ''}`}>
            <div className="timeline-marker">
              <span className="marker-ring" />
            </div>
            <div className="timeline-card">
              <div className="timeline-meta">
                <span className="timeline-period">{entry.period}</span>
                <span className="timeline-phase">{entry.phase}</span>
              </div>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
              <div className="tech-chip-wrap">
                {entry.artifacts.map((art) => (
                  <span key={art} className="tech-chip">
                    {art}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
