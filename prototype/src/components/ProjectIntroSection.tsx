import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from './SafeImage';
import { prefersReducedMotion } from '../motion/motionTokens';

gsap.registerPlugin(ScrollTrigger);

export function ProjectIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryImgRef = useRef<HTMLDivElement>(null);
  const secondaryImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Independent parallax & subtle scale-settle on contrasting images
      if (primaryImgRef.current) {
        gsap.fromTo(
          primaryImgRef.current,
          { scale: 1.08, yPercent: -6 },
          {
            scale: 1.0,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (secondaryImgRef.current) {
        gsap.fromTo(
          secondaryImgRef.current,
          { scale: 1.05, yPercent: 10 },
          {
            scale: 1.0,
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      const splitLines = sectionRef.current?.querySelectorAll('.js-split-line');
      if (splitLines?.length) {
        gsap.fromTo(
          splitLines,
          { yPercent: 108, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.11,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="storytelling"
      ref={sectionRef}
      data-nav-theme="light"
      className="relative -mt-[2px] bg-[#E8E3D9] text-[#1B1D1A] pt-28 md:pt-36 pb-28 md:pb-40 overflow-hidden"
    >
      {/* Mobile/Tablet (< lg): Rising Curved Arch Transition from Dark Hero */}
      <div className="lg:hidden absolute top-0 inset-x-0 pointer-events-none leading-none -translate-y-[1px]">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="w-full h-8 md:h-14 fill-[#1B1D1A]">
          <path d="M0,0 L1440,0 L1440,8 Q720,64 0,8 Z" />
        </svg>
      </div>

      {/* Desktop (>= lg): Seamless Travertine (#F3EFE7) to Drafting (#E8E3D9) Handoff */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 inset-x-0 h-20 pointer-events-none bg-gradient-to-b from-[#F3EFE7] to-transparent"
      />

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:pl-20">
        {/* Oversized Condensed Editorial Heading */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#8C6849] block mb-4">
            02 / Architectural Storytelling
          </span>
          <h2 className="font-serif-display text-5xl sm:text-7xl md:text-[6rem] leading-[0.88] tracking-[-0.03em] uppercase font-normal">
            <span className="block overflow-hidden pb-1">
              <span className="js-split-line block">Contemporary Duplex</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="js-split-line block italic normal-case text-[#8C6849]">
                Architecture
              </span>
            </span>
          </h2>
        </div>

        {/* Two Contrasting Architectural Proportions with Independent Parallax & Reveal Timings */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary 16:10 Interior Frame */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden aspect-[16/10] bg-[#D9D3C7]" data-reveal="clip-left">
              <div ref={primaryImgRef} className="w-full h-[112%] -mt-[6%] will-change-transform">
                <SafeImage
                  src="/images/interior-living.jpg"
                  alt="Double-height duplex living space opening onto landscaped courtyard"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4" data-reveal="line">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5C5B55]">
                01 — Courtyard Living &amp; Daylight
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#8C6849]">
                4:3 / 16:10 Study
              </span>
            </div>
          </div>

          {/* Secondary 3:4 Portrait Material Frame (Delayed & Counter-Parallax) */}
          <div className="lg:col-span-5 lg:mt-16">
            <div
              className="overflow-hidden aspect-[3/4] max-w-md mx-auto lg:mx-0 bg-[#D9D3C7]"
              data-reveal="clip"
              data-reveal-delay="0.18"
            >
              <div ref={secondaryImgRef} className="w-full h-[112%] -mt-[6%] will-change-transform">
                <SafeImage
                  src="/images/story-courtyard-portrait.jpg"
                  alt="Private landscaped courtyard viewed through floor-to-ceiling glass doors"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="mt-4 max-w-md mx-auto lg:mx-0 space-y-2" data-reveal="line">
              <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5C5B55]">
                02 — Natural Stone, Timber &amp; Glass
              </span>
              <p className="text-sm text-[#5C5B55] leading-relaxed">
                Private entrances, individual parking, and landscaped surroundings compose
                a quieter way of residential living.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
