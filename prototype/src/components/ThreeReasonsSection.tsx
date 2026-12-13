import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from './SafeImage';
import { prefersReducedMotion } from '../motion/motionTokens';

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    num: '01',
    title: 'Private Residences',
    description:
      'Twenty independent duplex row houses across Row A and Row B—each with its own ground-level entrance and dedicated private parking.',
    image: '/images/reason-private-entry.jpg',
    alt: 'Private duplex entrance with solid teak door and covered parking porch',
  },
  {
    num: '02',
    title: 'Contemporary Architecture',
    description:
      'Modern geometric elevations combining natural stone finishes, warm wooden architectural accents, and frameless glass balcony railings.',
    image: '/images/reason-geometric-facade.jpg',
    alt: 'Row of contemporary duplex houses with geometric cantilevered volumes',
  },
  {
    num: '03',
    title: 'Landscaped Living',
    description:
      'Surrounded by manicured greenery, shaded perimeter pathways, and private courtyard thresholds inside a gated community.',
    image: '/images/amenity-garden.jpg',
    alt: 'Landscaped courtyard garden and shaded perimeter pathways',
  },
];

export function ThreeReasonsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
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
      id="reasons"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative bg-[#1B1D1A] text-[#F3EFE7] py-28 md:py-36 border-t border-[#F3EFE7]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:pl-20">
        <div className="max-w-4xl mb-16 md:mb-24">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#8C6849] block mb-4">
            08 / Three Reasons
          </span>
          <h2 className="font-serif-display text-4xl sm:text-6xl md:text-[4.5rem] leading-[0.94] tracking-[-0.02em] uppercase font-normal">
            <span className="block overflow-hidden pb-1">
              <span className="js-split-line block">Why Monolith</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="js-split-line block italic normal-case text-[#E8DFD1]">
                &amp; Courtyard
              </span>
            </span>
          </h2>
        </div>

        <div className="space-y-20 md:space-y-28">
          {REASONS.map((item, idx) => (
            <article
              key={item.num}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center border-t border-[#F3EFE7]/15 pt-12"
            >
              <div className="lg:col-span-2" data-reveal="line">
                <span className="font-serif-display text-6xl md:text-7xl text-[#8C6849]">
                  {item.num}
                </span>
              </div>

              <div className="lg:col-span-4" data-reveal="line">
                <h3 className="font-serif-display text-3xl md:text-4xl uppercase font-normal">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm md:text-base text-[#F3EFE7]/70 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div
                className="lg:col-span-6 overflow-hidden aspect-[16/10] bg-[#262824]"
                data-reveal={idx % 2 === 0 ? 'clip-left' : 'clip-right'}
              >
                <div className="w-full h-[112%] -mt-[6%]" data-parallax="8">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
