import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../motion/motionTokens';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);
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
    }, 3400);

    const preloadImg = new Image();
    preloadImg.src = '/images/hero-day.jpg';

    const runTimeline = () => {
      if (cancelled || !rootRef.current || !portalRef.current || !imgRef.current) return;

      const isMobile = window.innerWidth < 768;
      const slitClip = isMobile
        ? 'inset(22% 38% 22% 38%)'
        : 'inset(16% 43.5% 16% 43.5%)';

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

        // Vertical carved stone portal opens from center slit
        tl.fromTo(
          portalRef.current,
          { clipPath: 'inset(50% 49.6% 50% 49.6%)', opacity: 1 },
          {
            clipPath: slitClip,
            duration: 0.72,
            ease: 'power3.inOut',
          }
        )
          .fromTo(
            imgRef.current,
            { scale: 1.07 },
            { scale: 1.025, duration: 0.72, ease: 'power2.out' },
            '<'
          )
          .to(
            monogramRef.current,
            { opacity: 0, scale: 0.98, y: -6, duration: 0.38, ease: 'power2.inOut' },
            '+=0.18'
          )
          // Portal expands to reveal full architectural scene
          .to(
            portalRef.current,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.95,
              ease: 'cubic-bezier(0.76, 0, 0.24, 1)',
            },
            '-=0.18'
          )
          .to(
            imgRef.current,
            { scale: 1.0, duration: 0.95, ease: 'power2.out' },
            '<'
          )
          .to(rootRef.current, { opacity: 0, duration: 0.22, ease: 'power1.out' });
      }, rootRef);

      return () => ctx.revert();
    };

    let cleanupGsap: (() => void) | undefined;
    if (preloadImg.complete) {
      cleanupGsap = runTimeline();
    } else {
      preloadImg.onload = () => {
        cleanupGsap = runTimeline();
      };
      preloadImg.onerror = () => {
        cleanupGsap = runTimeline();
      };
    }

    return () => {
      cancelled = true;
      clearTimeout(safetyTimer);
      cleanupGsap?.();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      data-testid="stone-portal-preloader"
      className="fixed inset-0 z-[100] bg-[#1B1D1A] text-[#F3EFE7] overflow-hidden select-none"
    >
      {/* Subtle Architectural Stone Hairline Frame */}
      <div className="absolute inset-5 md:inset-8 border border-[#F3EFE7]/12 pointer-events-none z-20" />

      {/* Carved Stone Portal Mask */}
      <div
        ref={portalRef}
        className="absolute inset-0 will-change-[clip-path]"
        style={{ clipPath: 'inset(50% 49.6% 50% 49.6%)' }}
      >
        <img
          ref={imgRef}
          src="/images/hero-day.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1B1D1A]/30" />
      </div>

      {/* Restrained Monogram & Identity (Visible Immediately on Frame 0) */}
      <div
        ref={monogramRef}
        className="relative z-30 h-full flex flex-col items-center justify-between py-12 px-6 pointer-events-none"
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.3em] text-[#F3EFE7]/55">
          Architectural Folio · 20 Residences
        </span>

        <div className="text-center">
          <div className="w-8 h-8 mx-auto border border-[#8C6849] flex items-center justify-center mb-4">
            <span className="font-serif-display text-sm text-[#E8DFD1]">M</span>
          </div>
          <p className="font-serif-display text-2xl md:text-3xl tracking-tight text-[#F3EFE7]">
            Monolith &amp; Courtyard
          </p>
        </div>

        <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#F3EFE7]/45">
          Entering Stone Portal
        </span>
      </div>

      {/* Reliable Skip Path */}
      <button
        onClick={() => {
          setDone(true);
          onComplete();
        }}
        className="absolute bottom-8 right-8 z-40 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#F3EFE7]/60 hover:text-[#F3EFE7] border-b border-[#F3EFE7]/30 pb-0.5 cursor-pointer"
      >
        Skip
      </button>
    </div>
  );
}
