// High-frequency scroll telemetry store (updates DOM CSS vars without React re-renders at 60fps)

export interface ScrollSnapshot {
  y: number;
  progress: number; // 0..1
  velocity: number; // damped signed velocity
  speed: number;    // absolute speed
}

const listeners = new Set<(snap: ScrollSnapshot) => void>();

export const scrollStore: ScrollSnapshot = {
  y: 0,
  progress: 0,
  velocity: 0,
  speed: 0,
};

let initialized = false;

export function initScrollEngine() {
  if (initialized || typeof window === 'undefined') return () => {};
  initialized = true;

  let lastY = window.scrollY;
  let targetVelocity = 0;
  let rafId = 0;

  const update = () => {
    const currentY = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const delta = currentY - lastY;
    lastY = currentY;

    // Smooth velocity damping
    targetVelocity = targetVelocity * 0.84 + delta * 0.35;
    if (Math.abs(targetVelocity) < 0.04) targetVelocity = 0;

    scrollStore.y = currentY;
    scrollStore.progress = Math.min(1, Math.max(0, currentY / maxScroll));
    scrollStore.velocity = targetVelocity;
    scrollStore.speed = Math.min(45, Math.abs(targetVelocity));

    const root = document.documentElement;
    root.style.setProperty('--scroll-p', scrollStore.progress.toFixed(4));
    root.style.setProperty('--scroll-y', `${currentY.toFixed(1)}px`);
    root.style.setProperty('--scroll-v', Math.max(-18, Math.min(18, targetVelocity)).toFixed(2));
    root.style.setProperty('--scroll-skew', `${Math.max(-2.2, Math.min(2.2, targetVelocity * 0.09)).toFixed(3)}deg`);

    listeners.forEach((fn) => fn(scrollStore));
    rafId = window.requestAnimationFrame(update);
  };

  rafId = window.requestAnimationFrame(update);

  return () => {
    window.cancelAnimationFrame(rafId);
    initialized = false;
  };
}

export function subscribeScroll(fn: (snap: ScrollSnapshot) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
