import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from './SafeImage';
import { MOTION_TOKENS, prefersReducedMotion } from '../motion/motionTokens';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onExploreMasterplan: () => void;
}

export function HeroSection({ ready, onExploreMasterplan }: HeroSectionProps) {
  const [mood, setMood] = useState<'day' | 'evening'>('day');
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        duration: MOTION_TOKENS.duration.editorial,
        stagger: 0.11,
        ease: MOTION_TOKENS.ease.editorial,
        clearProps: 'transform',
      });

      if (bgRef.current && sectionRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#1B1D1A] text-[#F3EFE7]"
    >
      {/* Full-Bleed Architectural Frame */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            mood === 'day' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <SafeImage
            src="/images/hero-day.jpg"
            alt="Contemporary duplex row house in morning daylight"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            mood === 'evening' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <SafeImage
            src="/images/hero-evening.jpg"
            alt="Contemporary duplex row house at evening"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Controlled Tonal Vignette for Typography Contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B1D1A]/55 via-[#1B1D1A]/20 to-[#1B1D1A]/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_65%,rgba(27,29,26,0.55),transparent_62%)]" />
      </div>

      {/* Editorial Composition: Integrated Lower-Left Monumental Title + Footer Controls */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 md:px-10 pt-24 pb-12 md:pb-16 flex flex-col justify-between">
        <div className="h-6" />

        {/* Integrated Asymmetric Editorial Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end my-auto pt-16">
          <div className="lg:col-span-8">
            <p className="hero-stagger font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#E8DFD1]/85 mb-4">
              Row A (A-01–A-10) · Row B (B-01–B-10) · Gated Enclave
            </p>
            <h1 className="hero-stagger font-serif-display text-6xl sm:text-8xl lg:text-[7.5rem] leading-[0.86] tracking-[-0.03em] font-normal uppercase">
              Monolith <br />
              <span className="italic normal-case text-[#E8DFD1] tracking-[-0.02em]">
                &amp; Courtyard
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-3">
            <p className="hero-stagger text-sm md:text-base text-[#F3EFE7]/85 max-w-xs leading-relaxed">
              Twenty contemporary duplex row houses composed in natural stone, warm timber
              louvers, and frameless glass.
            </p>
          </div>
        </div>

        {/* Bottom Filmic Controls */}
        <div className="hero-stagger flex flex-col sm:flex-row items-center justify-between gap-5 pt-4">
          {/* By Day / By Evening Trigger */}
          <div
            role="group"
            aria-label="Architectural lighting mode"
            className="flex items-center gap-5 text-[11px] font-mono-tech uppercase tracking-[0.22em]"
          >
            <button
              data-testid="hero-mood-day"
              onClick={() => setMood('day')}
              aria-pressed={mood === 'day'}
              className={`pb-1 border-b transition-all cursor-pointer ${
                mood === 'day'
                  ? 'border-[#F3EFE7] text-[#F3EFE7]'
                  : 'border-transparent text-[#F3EFE7]/55 hover:text-[#F3EFE7]'
              }`}
            >
              By Day
            </button>
            <span className="text-[#F3EFE7]/30">/</span>
            <button
              data-testid="hero-mood-evening"
              onClick={() => setMood('evening')}
              aria-pressed={mood === 'evening'}
              className={`pb-1 border-b transition-all cursor-pointer ${
                mood === 'evening'
                  ? 'border-[#F3EFE7] text-[#F3EFE7]'
                  : 'border-transparent text-[#F3EFE7]/55 hover:text-[#F3EFE7]'
              }`}
            >
              By Evening
            </button>
          </div>

          {/* Scroll Invitation */}
          <div className="hidden md:flex flex-col items-center gap-2 text-[10px] font-mono-tech uppercase tracking-[0.28em] text-[#F3EFE7]/70">
            <span>Scroll to Enter</span>
            <span className="w-px h-6 bg-gradient-to-b from-[#F3EFE7]/75 to-transparent" />
          </div>

          {/* Masterplan Action */}
          <button
            data-testid="hero-explore-btn"
            onClick={onExploreMasterplan}
            className="text-[11px] font-mono-tech uppercase tracking-[0.22em] border-b border-[#F3EFE7]/60 pb-1 hover:border-[#F3EFE7] transition-colors cursor-pointer"
          >
            Explore 20 Residences →
          </button>
        </div>
      </div>

      {/* Subtle Architectural Arch Transition Cap into Section 02 (#F3EFE7) */}
      <div className="absolute bottom-0 inset-x-0 z-20 pointer-events-none leading-none">
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="w-full h-6 md:h-10 fill-[#F3EFE7]"
        >
          <path d="M0,48 L0,24 Q720,-20 1440,24 L1440,48 Z" />
        </svg>
      </div>
    </section>
  );
}
