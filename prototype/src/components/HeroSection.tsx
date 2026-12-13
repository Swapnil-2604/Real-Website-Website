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
  const mediaPlaneRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const editorialCardRef = useRef<HTMLDivElement>(null);
  const cardHeadingRef = useRef<HTMLHeadingElement>(null);
  const cardBodyRef = useRef<HTMLParagraphElement>(null);
  const actionPillRef = useRef<HTMLButtonElement>(null);
  const portalOutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop || !sectionRef.current || !archRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=190%',
          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!sectionRef.current) return;
            const nextTheme = self.progress >= 0.85 ? 'light' : 'dark';
            if (sectionRef.current.dataset.navTheme !== nextTheme) {
              sectionRef.current.dataset.navTheme = nextTheme;
              window.dispatchEvent(new Event('nav-theme-sync'));
            }
          },
          onLeaveBack: () => {
            if (sectionRef.current && sectionRef.current.dataset.navTheme !== 'dark') {
              sectionRef.current.dataset.navTheme = 'dark';
              window.dispatchEvent(new Event('nav-theme-sync'));
            }
          },
        },
      });

      // 0% - 45%: Arch portal expansion + Sky-to-Courtyard vertical glide + title separation
      tl.fromTo(
        titleWrapRef.current,
        { yPercent: 0, opacity: 1 },
        { yPercent: -65, opacity: 0, duration: 0.45, ease: 'none' },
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
            duration: 0.45,
            ease: 'power2.inOut',
          },
          0
        )
        .fromTo(
          mediaPlaneRef.current,
          { scale: 1.08, yPercent: -4 },
          { scale: 1.0, yPercent: 4, duration: 0.55, ease: 'none' },
          0
        )
        .fromTo(
          overlayRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
          0.22
        )
        .to(
          overlayRef.current,
          { yPercent: -65, opacity: 0, duration: 0.2, ease: 'none' },
          0.42
        )
        // 45% - 78%: Floating Travertine Editorial Card + Explore Masterplan pill
        .fromTo(
          editorialCardRef.current,
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.14, ease: 'power3.out' },
          0.45
        )
        .fromTo(
          [cardHeadingRef.current, cardBodyRef.current],
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.12, stagger: 0.04, ease: 'power2.out' },
          0.48
        )
        .fromTo(
          actionPillRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.12, ease: 'power2.out' },
          0.48
        )
        .to(
          editorialCardRef.current,
          { y: -40, opacity: 0, duration: 0.14, ease: 'power2.in' },
          0.7
        )
        .to(
          actionPillRef.current,
          { y: 12, opacity: 0, duration: 0.1, ease: 'none' },
          0.78
        )
        // 78% - 100%: Rising Circular Portal Transition into #storytelling
        .fromTo(
          portalOutRef.current,
          { clipPath: 'circle(14% at 50% 115%)', opacity: 0 },
          { clipPath: 'circle(95% at 50% 50%)', opacity: 1, duration: 0.22, ease: 'power2.inOut' },
          0.78
        );
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#1B1D1A] text-[#F3EFE7]"
    >
      {/* Subtle Inner Architectural Hairline Frame */}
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
          <div ref={mediaPlaneRef} className="absolute inset-0 will-change-transform">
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

          {/* 45% - 78%: Floating Travertine Editorial Card (Desktop Pinned Sequence) */}
          <div
            ref={editorialCardRef}
            className="hidden lg:block absolute left-20 bottom-20 z-20 bg-[#F3EFE7]/95 backdrop-blur-md text-[#1B1D1A] border border-[#1B1D1A]/10 p-8 md:p-10 max-w-md opacity-0 pointer-events-none"
          >
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#8C6849] block mb-3">
              Architectural Rhythm
            </span>
            <h3
              ref={cardHeadingRef}
              className="font-serif-display text-3xl md:text-4xl leading-[1.02] font-normal"
            >
              Stone, Timber &amp; Private Courtyards
            </h3>
            <p
              ref={cardBodyRef}
              className="mt-3 text-sm text-[#5C5B55] leading-relaxed"
            >
              Sangamner grey-brown stone cladding, warm teak louvers, frameless glass
              railings, and private ground-level entrances across 20 contemporary duplex
              residences.
            </p>
          </div>

          {/* Bottom-Center Action Pill during Mid-Pin Dwell */}
          <button
            ref={actionPillRef}
            type="button"
            onClick={onExploreMasterplan}
            className="hidden lg:inline-flex items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 z-20 px-6 py-2.5 bg-[#1B1D1A]/85 text-[#F3EFE7] border border-[#F3EFE7]/25 backdrop-blur-md font-mono-tech text-[10px] uppercase tracking-[0.24em] opacity-0 hover:bg-[#8C6849] hover:border-[#8C6849] transition-colors cursor-pointer"
          >
            Explore Masterplan ↓
          </button>

          {/* 78% - 100%: Rising Circular Travertine Portal Curtain into #storytelling */}
          <div
            ref={portalOutRef}
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 z-30 bg-[#F3EFE7] pointer-events-none opacity-0"
          />
        </div>
      </div>
    </section>
  );
}
