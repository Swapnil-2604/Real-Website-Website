import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { prefersReducedMotion } from '../motion/motionTokens';

gsap.registerPlugin(ScrollTrigger);

const EXHIBITION_FRAMES = [
  {
    num: '01',
    title: 'Modern Geometric Elevations',
    subtitle: 'Architectural Exterior',
    description:
      'Cantilevered upper volumes and crisp horizontal planes give each duplex a quiet, sculptural presence.',
    image: '/images/hero-day.jpg',
    secondaryImage: '/images/arch-stone-timber.jpg',
    secondaryAlt: 'Secondary stone and timber louver detail',
    secondaryCaption: 'Detail — Stone & Timber',
    frameClass: 'lg:w-[46vw] lg:max-h-[48vh] aspect-[16/10]',
    offsetClass: 'lg:mt-0',
  },
  {
    num: '02',
    title: 'Corner Massing & Timber Soffits',
    subtitle: 'Portrait Residence',
    description:
      'Natural stone cladding meets warm timber soffits and frameless glass balcony railings.',
    image: '/images/residences-elevation.jpg',
    frameClass: 'lg:w-[27vw] lg:max-h-[52vh] aspect-[3/4]',
    offsetClass: 'lg:mt-4',
  },
  {
    num: '03',
    title: 'Stone & Louver Craft',
    subtitle: 'Material Detail',
    description:
      'Vertical timber louvers filter afternoon sunlight while preserving privacy across upper balconies.',
    image: '/images/arch-stone-timber.jpg',
    frameClass: 'lg:w-[35vw] lg:max-h-[46vh] aspect-[4/3]',
    offsetClass: 'lg:mt-2',
  },
  {
    num: '04',
    title: 'Courtyard Light & Threshold',
    subtitle: 'Interior / Exterior Connection',
    description:
      'Floor-to-ceiling sliding glass dissolves the boundary between interior living spaces and landscaped gardens.',
    image: '/images/exhibition-courtyard.jpg',
    frameClass: 'lg:w-[50vw] lg:max-h-[46vh] aspect-[21/9]',
    offsetClass: 'lg:mt-6',
  },
];

export function ArchitectureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop || !sectionRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const chapters = Array.from(
        track.querySelectorAll<HTMLElement>('[data-exhibit-chapter]')
      );

      const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getScrollDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollDist()}`,
          pin: true,
          scrub: 1.0,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const dist = getScrollDist();
            const currentX = self.progress * dist;
            setProgress(Math.round(self.progress * 100));

            // Determine active chapter from actual DOM positions so counter never leads visibility
            const triggerLine = currentX + window.innerWidth * 0.52;
            let activeIdx = 0;
            chapters.forEach((el, idx) => {
              if (el.offsetLeft <= triggerLine) {
                activeIdx = idx;
              }
            });
            if (self.progress >= 0.96) {
              activeIdx = chapters.length - 1;
            }
            setActiveSlide(activeIdx);
          },
        },
      });

      stRef.current = tween.scrollTrigger ?? null;

      // Subtle background typography drift
      gsap.to('[data-exhibit-bg]', {
        xPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollDist()}`,
          scrub: true,
        },
      });

      // Subtle scale settle inside exhibition frames
      gsap.fromTo(
        '[data-exhibit-img]',
        { scale: 1.04 },
        {
          scale: 1.0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${getScrollDist()}`,
            scrub: true,
          },
        }
      );

      // Subtle counter-parallax on Chapter 01 secondary detail plate
      gsap.to('[data-exhibit-secondary]', {
        xPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollDist()}`,
          scrub: true,
        },
      });
    }, sectionRef);

    return () => {
      stRef.current = null;
      ctx.revert();
    };
  }, []);

  const stepChapter = (dir: -1 | 1) => {
    const track = trackRef.current;
    const st = stRef.current;
    if (!track || !st) return;

    const chapters = Array.from(
      track.querySelectorAll<HTMLElement>('[data-exhibit-chapter]')
    );
    const nextIdx = Math.max(0, Math.min(chapters.length - 1, activeSlide + dir));
    const dist = Math.max(1, track.scrollWidth - window.innerWidth);
    const targetX = Math.min(dist, Math.max(0, chapters[nextIdx].offsetLeft - 40));
    const targetY = st.start + (targetX / dist) * (st.end - st.start);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative bg-[#1B1D1A] text-[#F3EFE7] lg:h-screen flex flex-col justify-between overflow-hidden"
    >
      {/* Oversized Background Architectural Typography */}
      <div
        data-exhibit-bg=""
        aria-hidden="true"
        className="hidden lg:block absolute top-[54%] -translate-y-1/2 left-12 pointer-events-none select-none font-serif-display text-[16vw] leading-none tracking-[-0.03em] text-[#F3EFE7]/[0.04] whitespace-nowrap will-change-transform"
      >
        ARCHITECTURE
      </div>

      {/* Top Editorial Header */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-10 pt-20 lg:pt-24 pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8C6849] block mb-2">
            08 / Architectural Exhibition
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight">
            Crafted in Stone,{' '}
            <span className="italic text-[#E8DFD1]">Timber &amp; Glass.</span>
          </h2>
        </div>

        {/* Desktop Progress + Accessible Chapter Controls */}
        <div className="hidden lg:flex items-center gap-5">
          <div className="flex items-center gap-2">
            <button
              data-testid="exhibit-prev"
              onClick={() => stepChapter(-1)}
              aria-label="Previous architectural plate"
              className="p-2.5 border border-[#F3EFE7]/25 hover:border-[#8C6849] text-[#F3EFE7]/80 hover:text-[#F3EFE7] cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              data-testid="exhibit-next"
              onClick={() => stepChapter(1)}
              aria-label="Next architectural plate"
              className="p-2.5 border border-[#F3EFE7]/25 hover:border-[#8C6849] text-[#F3EFE7]/80 hover:text-[#F3EFE7] cursor-pointer transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="w-32 h-px bg-[#F3EFE7]/20 relative">
            <div
              className="h-full bg-[#8C6849] transition-all duration-75"
              style={{ width: `${Math.max(8, progress)}%` }}
            />
          </div>
          <span data-testid="exhibit-counter" className="font-mono-tech text-[11px] text-[#F3EFE7]/75">
            0{activeSlide + 1} / 0{EXHIBITION_FRAMES.length}
          </span>
        </div>
      </div>

      {/* Desktop: Continuous Pinned Horizontal Exhibition | Mobile: Natural Vertical Stack */}
      <div
        ref={trackRef}
        className="relative z-10 px-5 md:px-10 lg:pr-20 pb-20 lg:pb-12 my-auto flex flex-col lg:flex-row items-start gap-14 lg:gap-12 lg:w-max"
      >
        {EXHIBITION_FRAMES.map((frame) => (
          <article
            key={frame.num}
            data-exhibit-chapter={frame.num}
            className={`w-full lg:w-auto shrink-0 ${frame.offsetClass} flex flex-col lg:flex-row lg:items-start lg:gap-10`}
          >
            <div>
              <div className={`w-full overflow-hidden bg-[#262824] ${frame.frameClass}`}>
                <div data-exhibit-img="" className="w-full h-full will-change-transform">
                  <SafeImage
                    src={frame.image}
                    alt={frame.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-4 max-w-md pr-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8C6849] block mb-1">
                  {frame.num} — {frame.subtitle}
                </span>
                <h3 className="font-serif-display text-2xl md:text-3xl font-normal">
                  {frame.title}
                </h3>
                <p className="mt-1.5 text-xs md:text-sm text-[#F3EFE7]/70 leading-relaxed">
                  {frame.description}
                </p>
              </div>
            </div>

            {/* Secondary Contrasting Architectural Detail on Desktop Chapter 01 */}
            {frame.secondaryImage && (
              <div data-exhibit-secondary="" className="hidden lg:block lg:w-[19vw] lg:mt-8 shrink-0">
                <div className="w-full aspect-[3/4] overflow-hidden bg-[#262824] opacity-90">
                  <SafeImage
                    src={frame.secondaryImage}
                    alt={frame.secondaryAlt ?? ''}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="mt-3 block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F3EFE7]/50">
                  {frame.secondaryCaption}
                </span>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
