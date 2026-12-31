import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Logo } from '@/data/business';

export default function Loader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const droneRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = rootRef.current;
    const drone = droneRef.current;
    const bar = barRef.current;
    if (!root) return;

    if (reduce || !drone || !bar) {
      gsap.set(root, { autoAlpha: 0, pointerEvents: 'none' });
      return;
    }

    const tl = gsap.timeline({ onComplete: () => { root.style.display = 'none'; } });
    tl.fromTo(
      drone,
      { y: -40, opacity: 0, scale: 0.85 },
      { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' }
    )
      .to(drone, { x: 6, duration: 0.5, ease: 'sine.inOut' })
      .to(drone, { x: -6, duration: 0.5, ease: 'sine.inOut' })
      .to(drone, { x: 0, duration: 0.5, ease: 'sine.inOut' }, '<')
      .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.2)
      .to(drone, { opacity: 1, duration: 0.1 })
      .to(root, { autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, '+=0.15');

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      aria-hidden="true"
    >
      <div className="tech-grid absolute inset-0 opacity-40" />
      <div ref={droneRef} className="relative z-10 flex flex-col items-center">
        <Logo className="h-20 w-auto" />
        <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.4em] text-silver">
          Precision From Above
        </p>
      </div>
      <div className="mt-10 h-px w-48 overflow-hidden bg-white/15">
        <div ref={barRef} className="h-full w-full origin-left bg-white" />
      </div>
    </div>
  );
}
