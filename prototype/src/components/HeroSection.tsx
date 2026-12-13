import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from './SafeImage';
import { prefersReducedMotion } from '../motion/motionTokens';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onExploreMasterplan: () => void;
}

export function HeroSection({ ready, onExploreMasterplan }: HeroSectionProps) {
  const [mood, setMood] = useState<'day' | 'evening'>('day');
  const sectionRef = useRef<HTMLElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop || !sectionRef.current || !archRef.current) return;

    const ctx = gsap.context(() => {
      // ERA-style pinned expanding arch portal on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1100',
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        titleWrapRef.current,
        { y: -48, opacity: 0.15, duration: 0.5, ease: 'none' },
        0
      )
        .fromTo(
          archRef.current,
          {
            width: '26vw',
            height: '38vh',
            borderTopLeftRadius: '400px',
            borderTopRightRadius: '400px',
          },
          {
            width: '100vw',
            height: '100vh',
            borderTopLeftRadius: '0px',
            borderTopRightRadius: '0px',
            duration: 1,
            ease: 'power2.inOut',
          },
          0
        )
        .fromTo(
          overlayRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          0.65
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#1B1D1A] text-[#F3EFE7]"
    >
      {/* Subtle Inner Architectural Hairline Frame (ERA-inspired) */}
      <div className="hidden lg:block absolute inset-6 border border-[#F3EFE7]/12 pointer-events-none z-10" />

      {/* Desktop Initial Centered Monumental Composition (Flanked by ROW A / ROW B) */}
      <div
        ref={titleWrapRef}
        className="hidden lg:flex relative z-10 h-full max-w-[1440px] mx-auto px-10 flex-col items-center justify-center pb-28 pointer-events-none"
      >
        <div className="w-full grid grid-cols-12 items-center">
          <span className="col-span-3 text-center font-mono-tech text-[11px] uppercase tracking-[0.5em] text-[#F3EFE7]/75">
            ROW A
          </span>
          <div className="col-span-6 text-center">
            <h1 className="font-serif-display text-[6.5rem] xl:text-[7.5rem] leading-[0.84] tracking-[-0.03em] uppercase font-normal">
              MONOLITH
              <span className="block italic normal-case text-[#E8DFD1] tracking-[-0.02em]">
                &amp; Courtyard
              </span>
            </h1>
          </div>
          <span className="col-span-3 text-center font-mono-tech text-[11px] uppercase tracking-[0.5em] text-[#F3EFE7]/75">
            ROW B
          </span>
        </div>
      </div>

      {/* Expanding Arch Portal (Desktop Scroll-Driven | Mobile Full-Bleed) */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center items-end pointer-events-none">
        <div
          ref={archRef}
          className="relative w-full h-screen lg:w-[26vw] lg:h-[38vh] lg:rounded-t-[400px] overflow-hidden border-t border-x border-[#F3EFE7]/20 bg-[#1B1D1A] pointer-events-auto will-change-[width,height,border-radius]"
        >
          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              mood === 'day' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <SafeImage
              src="/images/hero-day.jpg"
              alt="Contemporary duplex row house in morning daylight"
              className="w-full h-full object-cover"
              priority
              sizes="100vw"
            />
          </div>
          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              mood === 'evening' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <SafeImage
              src="/images/hero-evening.jpg"
              alt="Contemporary duplex row house at evening"
              className="w-full h-full object-cover"
              priority
              sizes="100vw"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#1B1D1A]/85 via-[#1B1D1A]/20 to-[#1B1D1A]/35" />

          {/* Expanded Full-Screen Hero Overlay Content (Cleared from Left Scroll Ruler) */}
          <div
            ref={overlayRef}
            className="relative z-10 h-full max-w-[1440px] mx-auto px-5 md:px-10 lg:pl-20 pt-24 pb-10 flex flex-col justify-between lg:opacity-0"
          >
            <div className="h-6" />

            <div className="max-w-3xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#E8DFD1]/85 mb-3">
                Twenty Contemporary Duplex Residences
              </p>
              <h2 className="font-serif-display text-5xl sm:text-7xl lg:text-[6rem] leading-[0.88] tracking-[-0.025em] uppercase font-normal">
                MONOLITH <br />
                <span className="italic normal-case text-[#E8DFD1]">&amp; Courtyard</span>
              </h2>
              <p className="mt-4 text-sm md:text-base text-[#F3EFE7]/85 max-w-md leading-relaxed">
                A quieter expression of private living across Row A and Row B.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Architectural lighting mode"
                className="flex items-center gap-4 text-[11px] font-mono-tech uppercase tracking-[0.22em]"
              >
                <button
                  data-testid="hero-mood-day"
                  onClick={() => setMood('day')}
                  aria-pressed={mood === 'day'}
                  className={`pb-1 border-b transition-colors cursor-pointer ${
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
                  className={`pb-1 border-b transition-colors cursor-pointer ${
                    mood === 'evening'
                      ? 'border-[#F3EFE7] text-[#F3EFE7]'
                      : 'border-transparent text-[#F3EFE7]/55 hover:text-[#F3EFE7]'
                  }`}
                >
                  By Evening
                </button>
              </div>

              <button
                data-testid="hero-explore-btn"
                onClick={onExploreMasterplan}
                className="text-[11px] font-mono-tech uppercase tracking-[0.22em] border-b border-[#F3EFE7]/60 pb-1 hover:border-[#F3EFE7] transition-colors cursor-pointer"
              >
                Explore 20 Residences →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
