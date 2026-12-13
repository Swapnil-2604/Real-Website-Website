import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from './SafeImage';
import { prefersReducedMotion } from '../motion/motionTokens';

gsap.registerPlugin(ScrollTrigger);

// Tunable Issue 01 & Issue 02 Hero constants
const HERO_SCROLL_LENGTH = '+=240%';
const ARCH_START = 0.0;
const ARCH_END = 0.16;
const ARCH_INITIAL_CLIP = 'inset(88% 43% 0% 43% round 999px 999px 0 0)';
const ARCH_FINAL_CLIP = 'inset(0% 0% 0% 0% round 0px)';
const ARCH_EASE = 'power2.inOut';
const HERO_IMAGE_INITIAL_SCALE = 1.14;
const HERO_IMAGE_SETTLED_SCALE = 1.03;
const GLIDE_START = 0.34;
const GLIDE_END = 0.7;
const GLIDE_INITIAL_Y = -3;
const GLIDE_FINAL_Y = 4;
const GLIDE_FINAL_SCALE = 1.0;
const CARD_ENTER_AT = 0.38;
const CTA_ENTER_AT = 0.44;
const DWELL_EXIT_AT = 0.7;
const HOLD_END = 0.76;
const PORTAL_REVEAL_AT = 0.76;
const PORTAL_INITIAL_CLIP = 'circle(0% at 50% 108%)';
const PORTAL_FINAL_CLIP = 'circle(135% at 50% 50%)';

interface HeroSectionProps {
  ready: boolean;
  onExploreMasterplan: () => void;
}

export function HeroSection({ ready, onExploreMasterplan }: HeroSectionProps) {
  const [mood, setMood] = useState<'day' | 'evening'>('day');
  const reducedMotion = prefersReducedMotion();
  const isDesktopInitial =
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches;
  const sectionRef = useRef<HTMLElement>(null);
  const archPortalRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const heroTitleGroupRef = useRef<HTMLDivElement>(null);
  const heroLeftLabelRef = useRef<HTMLSpanElement>(null);
  const heroRightLabelRef = useRef<HTMLSpanElement>(null);
  const heroScrollCueRef = useRef<HTMLDivElement>(null);
  const moodControlsRef = useRef<HTMLDivElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);
  const actionPillRef = useRef<HTMLButtonElement>(null);
  const portalOutRef = useRef<HTMLDivElement>(null);
  const portalInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop || !sectionRef.current || !archPortalRef.current) return;

    const ctx = gsap.context(() => {
      // 1A. Closed at 0% scroll — pure full-bleed Basalt architectural title stage
      gsap.set(archPortalRef.current, {
        clipPath: ARCH_INITIAL_CLIP,
        autoAlpha: 0,
        scale: 0.96,
      });
      gsap.set(portalOutRef.current, {
        clipPath: PORTAL_INITIAL_CLIP,
        autoAlpha: 0,
      });
      gsap.set(floatingCardRef.current, { autoAlpha: 0, x: -28, y: 10 });
      gsap.set(actionPillRef.current, { autoAlpha: 0, y: 24, scale: 0.96 });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'hero-pin',
          trigger: sectionRef.current,
          start: 'top top',
          end: HERO_SCROLL_LENGTH,
          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const heroEl = sectionRef.current;
            if (!heroEl) return;
            const nextTheme = self.progress >= 0.84 ? 'light' : 'dark';
            if (heroEl.getAttribute('data-nav-theme') !== nextTheme) {
              heroEl.setAttribute('data-nav-theme', nextTheme);
              window.dispatchEvent(new CustomEvent('nav-theme-sync'));
            }
          },
          onLeaveBack: () => {
            const heroEl = sectionRef.current;
            if (heroEl && heroEl.getAttribute('data-nav-theme') !== 'dark') {
              heroEl.setAttribute('data-nav-theme', 'dark');
              window.dispatchEvent(new CustomEvent('nav-theme-sync'));
            }
          },
        },
      });

      // 0.00 -> 0.20: Title Exit + Smooth Bottom-Center Arch Emergence + Scale Settle (1.14 -> 1.03)
      tl.fromTo(
        heroTitleGroupRef.current,
        { yPercent: 0, autoAlpha: 1 },
        { yPercent: -45, autoAlpha: 0, duration: 0.14, ease: 'power2.inOut' },
        ARCH_START
      )
        .fromTo(
          heroScrollCueRef.current,
          { autoAlpha: 1, y: 0 },
          { autoAlpha: 0, y: 16, duration: 0.1, ease: 'power2.in' },
          ARCH_START
        )
        .fromTo(
          heroLeftLabelRef.current,
          { x: 0, autoAlpha: 1 },
          { x: -48, autoAlpha: 0, duration: 0.14, ease: 'power2.out' },
          ARCH_START
        )
        .fromTo(
          heroRightLabelRef.current,
          { x: 0, autoAlpha: 1 },
          { x: 48, autoAlpha: 0, duration: 0.14, ease: 'power2.out' },
          ARCH_START
        )
        .fromTo(
          archPortalRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.04, ease: 'none' },
          ARCH_START
        )
        .fromTo(
          archPortalRef.current,
          {
            clipPath: ARCH_INITIAL_CLIP,
            scale: 0.96,
          },
          {
            clipPath: ARCH_FINAL_CLIP,
            scale: 1,
            duration: ARCH_END - ARCH_START,
            ease: ARCH_EASE,
          },
          ARCH_START
        )
        .fromTo(
          heroMediaRef.current,
          { scale: HERO_IMAGE_INITIAL_SCALE, yPercent: GLIDE_INITIAL_Y },
          {
            scale: HERO_IMAGE_SETTLED_SCALE,
            yPercent: GLIDE_INITIAL_Y,
            duration: ARCH_END - ARCH_START,
            ease: ARCH_EASE,
          },
          ARCH_START
        )
        // 0.34 -> 0.70: Dwell — vertical image glide from sky towards courtyard & terrace
        .to(
          heroMediaRef.current,
          {
            scale: GLIDE_FINAL_SCALE,
            yPercent: GLIDE_FINAL_Y,
            duration: GLIDE_END - GLIDE_START,
            ease: 'none',
          },
          GLIDE_START
        )
        .fromTo(
          moodControlsRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out' },
          ARCH_END
        )
        // 0.38 -> 0.70: Editorial Card (directional x/fade) + staggered Bottom-Centre CTA
        .fromTo(
          floatingCardRef.current,
          { autoAlpha: 0, x: -28, y: 10 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.1, ease: 'power3.out' },
          CARD_ENTER_AT
        )
        .fromTo(
          actionPillRef.current,
          { autoAlpha: 0, y: 24, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.1, ease: 'power2.out' },
          CTA_ENTER_AT
        )
        // 0.70 -> 0.76: Hold completes, clean exit before PORTAL_REVEAL_AT (0.76)
        .to(
          floatingCardRef.current,
          { autoAlpha: 0, x: -16, y: -24, duration: HOLD_END - DWELL_EXIT_AT, ease: 'power2.in' },
          DWELL_EXIT_AT
        )
        .to(
          [moodControlsRef.current, actionPillRef.current],
          { autoAlpha: 0, duration: HOLD_END - DWELL_EXIT_AT, ease: 'none' },
          DWELL_EXIT_AT
        )
        // PORTAL_REVEAL_AT -> 1.00: Populated Rising Travertine Portal Dome (hidden until PORTAL_REVEAL_AT)
        .fromTo(
          portalOutRef.current,
          { autoAlpha: 0, clipPath: PORTAL_INITIAL_CLIP },
          { autoAlpha: 1, clipPath: PORTAL_FINAL_CLIP, duration: 0.24, ease: 'power2.inOut' },
          PORTAL_REVEAL_AT
        )
        .fromTo(
          portalInnerRef.current,
          { y: 32 },
          { y: 0, duration: 0.18, ease: 'power2.out' },
          PORTAL_REVEAL_AT + 0.02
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
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#1B1D1A] text-[#F3EFE7] -mb-1"
    >
      {/* Subtle Architectural Hairline Perimeter Frame */}
      <div className="pointer-events-none absolute inset-4 md:inset-7 border border-[#F3EFE7]/12 z-20" />

      {/* Desktop Initial Full-Bleed Basalt Architectural Title Stage (hidden until Preloader completes so zero bleed occurs) */}
      <div
        className={`hidden lg:flex relative z-10 h-full max-w-[1440px] mx-auto px-10 flex-col items-center justify-center pointer-events-none transition-opacity duration-300 ${
          ready ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div ref={heroTitleGroupRef} className="w-full grid grid-cols-12 items-center">
          <span
            ref={heroLeftLabelRef}
            className="col-span-3 text-center font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#F3EFE7]/65"
          >
            ROW A
          </span>
          <div className="col-span-6 text-center">
            <h1 className="font-serif-display text-[6.5rem] xl:text-[7.5rem] leading-[0.86] tracking-[-0.03em] uppercase font-normal text-[#F3EFE7]">
              MONOLITH &amp;
              <span className="block italic normal-case text-[#D6B899] tracking-[-0.02em]">
                Courtyard
              </span>
            </h1>
            <p className="mt-5 font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#F3EFE7]/75">
              20 Contemporary Duplex Residences
            </p>
          </div>
          <span
            ref={heroRightLabelRef}
            className="col-span-3 text-center font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#F3EFE7]/65"
          >
            ROW B
          </span>
        </div>

        {/* Bottom-Center Vertical Hairline Scroll Cue */}
        <div
          ref={heroScrollCueRef}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-10 bg-gradient-to-b from-[#F3EFE7]/50 to-transparent" />
          <span className="font-mono-tech text-[9px] uppercase tracking-[0.28em] text-[#F3EFE7]/60">
            Scroll
          </span>
        </div>
      </div>

      {/* Arch Portal Media Layer (z-20 above title stage z-10 | Mobile & Reduced-Motion Full-Bleed) */}
      <div
        ref={archPortalRef}
        style={
          isDesktopInitial && !reducedMotion
            ? { clipPath: ARCH_INITIAL_CLIP, visibility: 'hidden', opacity: 0 }
            : undefined
        }
        className="absolute inset-0 z-20 overflow-hidden bg-[#1B1D1A] will-change-[clip-path,transform,opacity]"
      >
        <div ref={heroMediaRef} className="absolute -inset-y-[6%] inset-x-0 will-change-transform">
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

        {/* Mobile & Reduced-Motion Hero Typography */}
        <div
          className={`${
            reducedMotion ? 'flex' : 'lg:hidden flex'
          } relative z-10 h-full max-w-[1440px] mx-auto px-5 md:px-10 pt-24 pb-10 flex-col justify-between`}
        >
          <div className="h-4" />
          <div className={`max-w-xl ${reducedMotion ? 'mb-64' : ''}`}>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E8DFD1]/85 mb-3">
              20 Contemporary Duplex Residences
            </p>
            <h2 className="font-serif-display text-5xl sm:text-7xl leading-[0.88] tracking-[-0.025em] uppercase font-normal">
              MONOLITH &amp;
              <span className="block italic normal-case text-[#D6B899]">Courtyard</span>
            </h2>
            <p className="mt-4 text-sm text-[#F3EFE7]/85 max-w-md leading-relaxed">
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

        {/* Desktop Day / Evening Switcher (Fades in once arch opens, out before portal dome) */}
        <div
          ref={moodControlsRef}
          role="group"
          aria-label="Architectural lighting mode"
          className="hidden lg:flex items-center gap-4 absolute bottom-10 right-14 z-30 text-[11px] font-mono-tech uppercase tracking-[0.22em] opacity-0"
        >
          <button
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

        {/* Pinned Travertine Floating Editorial Card (Visible & static in reduced-motion) */}
        <div
          ref={floatingCardRef}
          data-testid="hero-editorial-card"
          className={`${
            reducedMotion ? 'block opacity-100 visible' : 'hidden lg:block invisible opacity-0'
          } absolute left-5 right-5 sm:right-auto sm:left-6 md:left-14 xl:left-24 bottom-24 z-30 bg-[#F3EFE7]/95 backdrop-blur-md text-[#1B1D1A] border border-[#1B1D1A]/15 p-5 md:p-8 max-w-md shadow-2xl pointer-events-none`}
        >
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#8C6849] block mb-2">
            Architectural Rhythm
          </span>
          <h3 className="font-serif-display text-2xl md:text-4xl leading-[1.02] font-normal">
            Stone, Timber &amp; Private Courtyards
          </h3>
          <p className="mt-2.5 text-xs md:text-sm text-[#5C5B55] leading-relaxed">
            Sangamner grey-brown stone cladding, warm teak timber louvers, frameless glass
            balcony railings, and private ground-level entrances across 20 contemporary duplex
            residences.
          </p>
        </div>

        {/* Bottom-Center Action Pill (Lenis scroll, min 44x44px touch target, hidden/unfocusable outside dwell) */}
        <button
          ref={actionPillRef}
          data-testid="hero-cta-pill"
          type="button"
          onClick={onExploreMasterplan}
          aria-label="Explore 20 residences masterplan"
          className={`${
            reducedMotion ? 'inline-flex opacity-100 visible' : 'hidden lg:inline-flex invisible opacity-0'
          } items-center justify-center gap-2 min-h-[44px] min-w-[44px] absolute bottom-8 left-1/2 -translate-x-1/2 z-30 px-6 py-3 bg-[#1B1D1A]/90 text-[#F3EFE7] border border-[#F3EFE7]/25 backdrop-blur-md font-mono-tech text-[10px] uppercase tracking-[0.24em] hover:bg-[#8C6849] hover:border-[#8C6849] transition-colors cursor-pointer`}
        >
          Explore Masterplan ↓
        </button>

        {/* PORTAL_REVEAL_AT -> 1.00: Populated Rising Travertine Portal Dome */}
        <div
          ref={portalOutRef}
          aria-hidden="true"
          style={{ clipPath: PORTAL_INITIAL_CLIP, visibility: 'hidden' }}
          className="hidden lg:flex absolute inset-0 bg-[#F3EFE7] z-40 items-center justify-center pointer-events-none"
        >
          <div ref={portalInnerRef} className="max-w-2xl px-6 text-center">
            <span className="font-mono-tech text-[11px] tracking-[0.24em] uppercase text-[#8C6849] block mb-4">
              20 Private Duplex Residences
            </span>
            <p className="font-serif-display text-4xl md:text-6xl text-[#1B1D1A] leading-[1.08] font-normal">
              Crafted in Stone, <span className="italic text-[#8C6849]">Teak &amp; Light</span>
            </p>
            <div className="w-14 h-px bg-[#8C6849]/50 mx-auto mt-6" />
          </div>
        </div>
      </div>
    </section>
  );
}
