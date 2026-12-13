import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from './SafeImage';
import { prefersReducedMotion } from '../motion/motionTokens';

gsap.registerPlugin(ScrollTrigger);

interface ArchitectureSectionProps {
  ready: boolean;
  onEnquire: () => void;
}

export function ArchitectureSection({ ready, onEnquire }: ArchitectureSectionProps) {
  const circleStageRef = useRef<HTMLDivElement>(null);
  const circleMaskRef = useRef<HTMLDivElement>(null);
  const circleImgRef = useRef<HTMLDivElement>(null);
  const circleTitleRef = useRef<HTMLDivElement>(null);
  const diptychRef = useRef<HTMLDivElement>(null);
  const diptychGridRef = useRef<HTMLDivElement>(null);
  const diptychLeftRef = useRef<HTMLDivElement>(null);
  const diptychRightRef = useRef<HTMLDivElement>(null);
  const diptychCaptionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop || !circleStageRef.current || !circleMaskRef.current) return;

    const ctx = gsap.context(() => {
      // Pinned Scroll-Scrubbed Circular Architectural Image Reveal (reverses smoothly)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: circleStageRef.current,
          start: 'top top',
          end: '+=1000',
          pin: true,
          scrub: 0.9,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        circleMaskRef.current,
        { clipPath: 'circle(16% at 50% 52%)' },
        { clipPath: 'circle(85% at 50% 50%)', duration: 1, ease: 'power2.inOut' },
        0
      )
        .fromTo(
          circleImgRef.current,
          { scale: 1.14, yPercent: 4 },
          { scale: 1.0, yPercent: 0, duration: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          circleTitleRef.current,
          { y: 20, opacity: 0.85 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
          0.3
        );
    }, circleStageRef);

    return () => ctx.revert();
  }, [ready]);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop || !diptychRef.current || !diptychGridRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: diptychRef.current,
          start: 'top 78%',
          end: 'bottom 38%',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        diptychLeftRef.current,
        { yPercent: -7 },
        { yPercent: 0, ease: 'none', duration: 1 },
        0
      )
        .fromTo(
          diptychRightRef.current,
          { yPercent: 7 },
          { yPercent: 0, ease: 'none', duration: 1 },
          0
        )
        .fromTo(
          diptychGridRef.current,
          { gap: '3rem' },
          { gap: '0.5rem', ease: 'none', duration: 1 },
          0
        )
        .fromTo(
          diptychCaptionRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, ease: 'power2.out', duration: 0.45 },
          0.45
        );
    }, diptychRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="architecture" className="relative bg-[#1B1D1A] text-[#1B1D1A]">
      {/* Part 1: Pinned Circular Architectural Image Reveal (Fills 100vw x 100vh) */}
      <div
        ref={circleStageRef}
        data-nav-theme="dark"
        className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#1B1D1A] text-[#F3EFE7]"
      >
        <div
          ref={circleMaskRef}
          data-testid="arch-circle-mask"
          className="absolute inset-0 will-change-[clip-path]"
        >
          <div ref={circleImgRef} className="w-full h-full will-change-transform">
            <SafeImage
              src="/images/arch-circular-facade.jpg"
              alt="Contemporary duplex architecture revealed through circular mask"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-[#1B1D1A]/45" />
        </div>

        <div
          ref={circleTitleRef}
          className="relative z-10 h-full max-w-[1440px] mx-auto px-5 md:px-10 flex flex-col items-center justify-center text-center pointer-events-none"
        >
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#E8DFD1] block mb-4">
            04 / Architecture
          </span>
          <h2 className="font-serif-display text-6xl sm:text-8xl md:text-[7.5rem] leading-[0.86] tracking-[-0.03em] uppercase font-normal">
            Space <br />
            to <span className="italic normal-case text-[#E8DFD1]">live in</span>
          </h2>
          <p className="mt-6 text-sm md:text-base text-[#F3EFE7]/85 max-w-md mx-auto leading-relaxed">
            Contemporary geometry, natural stone cladding, warm timber louvers, and glass
            balconies crafted for enduring residential proportion.
          </p>
        </div>
      </div>

      {/* Part 2: Scroll-Merging 3:4 Architectural Diptych */}
      <div
        ref={diptychRef}
        data-nav-theme="dark"
        className="relative bg-[#1B1D1A] text-[#F3EFE7] py-20 md:py-32 px-5 md:px-10 xl:pl-20"
      >
        <div className="relative max-w-5xl mx-auto">
          <div
            ref={diptychGridRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start will-change-[gap]"
          >
            <div ref={diptychLeftRef} className="md:mt-16 will-change-transform">
              <div className="overflow-hidden aspect-[3/4] bg-[#262824]" data-reveal="clip">
                <div className="w-full h-[112%] -mt-[6%]" data-parallax="12">
                  <SafeImage
                    src="/images/arch-timber-louver-portrait.jpg"
                    alt="Vertical teak timber louver screens meeting textured natural stone cladding"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <span className="mt-3 block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F3EFE7]/60">
                01 — Geometric Elevation &amp; Glass Balcony
              </span>
            </div>

            <div ref={diptychRightRef} className="will-change-transform">
              <div className="overflow-hidden aspect-[3/4] bg-[#262824]" data-reveal="clip-right">
                <div className="w-full h-[112%] -mt-[6%]" data-parallax="-10">
                  <SafeImage
                    src="/images/exhibition-courtyard.jpg"
                    alt="Private courtyard garden viewed through timber-framed glass doors"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <span className="mt-3 block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F3EFE7]/60">
                02 — Courtyard Threshold &amp; Natural Light
              </span>
            </div>
          </div>

          <div
            ref={diptychCaptionRef}
            data-testid="diptych-caption"
            className="mt-8 lg:mt-0 lg:absolute lg:left-6 lg:bottom-10 z-20 bg-[#1B1D1A]/80 backdrop-blur-md text-[#F3EFE7] border border-[#F3EFE7]/15 p-6 md:p-8 max-w-md lg:opacity-0"
          >
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#D6B899] block mb-2">
              Material &amp; Threshold
            </span>
            <p className="text-sm text-[#F3EFE7]/90 leading-relaxed">
              Natural stone cladding, warm teak timber louvers, and frameless glass balcony
              railings framing private courtyard living.
            </p>
          </div>
        </div>
      </div>

      {/* Part 3: Full-Bleed Architectural Statement + Circular CTA */}
      <div
        data-nav-theme="dark"
        className="relative h-[82vh] min-h-[540px] w-full overflow-hidden bg-[#1B1D1A] text-[#F3EFE7]"
      >
        <div className="w-full h-[115%] -mt-[7%]" data-parallax="12">
          <SafeImage
            src="/images/arch-stone-timber.jpg"
            alt="Natural stone cladding and warm timber louver facade"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B1D1A]/75 via-[#1B1D1A]/30 to-[#1B1D1A]/45" />

        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 md:px-10 lg:pl-20 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="max-w-xl" data-reveal="line">
            <h3 className="font-serif-display text-3xl sm:text-5xl md:text-6xl leading-[0.98] uppercase font-normal">
              Contemporary lines balanced with natural stone, timber &amp; glass.
            </h3>
            <p className="mt-4 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E8DFD1]/80">
              20 Duplex Row Houses · Row A &amp; Row B
            </p>
          </div>

          <button
            onClick={onEnquire}
            className="w-36 h-36 md:w-44 md:h-44 rounded-full border border-[#F3EFE7]/55 hover:border-[#F3EFE7] hover:bg-[#F3EFE7]/10 backdrop-blur-xs flex items-center justify-center text-center p-4 transition-all cursor-pointer shrink-0"
          >
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] leading-relaxed">
              Enquire <br /> Now
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
