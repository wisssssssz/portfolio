import { useEffect, useRef, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#+-';

export function ScrambleText({ text, className }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(text);
      return;
    }

    let timer = 0;
    const runScramble = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;
      let frame = 0;
      const totalFrames = Math.max(14, text.length * 1.1);

      window.clearInterval(timer);
      timer = window.setInterval(() => {
        frame += 1;
        const revealCount = Math.floor((frame / totalFrames) * text.length);
        const next = text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '/' || ch === '·') return ch;
            if (idx < revealCount) return ch;
            return GLYPHS[(idx + frame * 3) % GLYPHS.length];
          })
          .join('');
        setDisplay(next);
        if (frame >= totalFrames) {
          window.clearInterval(timer);
          setDisplay(text);
        }
      }, 28);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [text]);

  return (
    <span ref={elRef} className={className}>
      {display}
    </span>
  );
}
