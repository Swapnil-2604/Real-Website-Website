import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../motion/motionTokens';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true);
      onComplete();
      return;
    }

    let cancelled = false;
    const safetyTimer = setTimeout(() => {
      if (!cancelled) {
        setDone(true);
        onComplete();
      }
    }, 1800);

    const preloadImg = new Image();
    preloadImg.src = '/images/hero-day.jpg';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (!cancelled) {
            clearTimeout(safetyTimer);
            setDone(true);
            onComplete();
          }
        },
      });

      tl.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        { scaleY: 1, duration: 0.7, ease: 'power3.inOut' }
      ).to(rootRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.out',
      });
    }, rootRef);

    return () => {
      cancelled = true;
      clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      data-testid="stone-portal-preloader"
      className="fixed inset-0 z-[100] bg-[#1B1D1A] text-[#F3EFE7] flex flex-col items-center justify-between py-12 px-6 select-none"
    >
      <div className="w-6 h-6 border border-[#8C6849] flex items-center justify-center">
        <span className="font-serif-display text-xs text-[#E8DFD1]">M</span>
      </div>

      <div className="flex flex-col items-center gap-6">
        <p className="font-serif-display text-3xl md:text-4xl tracking-tight">
          Monolith &amp; Courtyard
        </p>
        <div ref={lineRef} className="w-px h-20 bg-[#F3EFE7]/45" />
      </div>

      <button
        onClick={() => {
          setDone(true);
          onComplete();
        }}
        className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#F3EFE7]/60 hover:text-[#F3EFE7] cursor-pointer"
      >
        Enter
      </button>
    </div>
  );
}
