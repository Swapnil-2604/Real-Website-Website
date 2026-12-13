import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from './SafeImage';
import { prefersReducedMotion } from '../motion/motionTokens';

gsap.registerPlugin(ScrollTrigger);

export function AmenitiesSection() {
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
      id="community"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative bg-[#1B1D1A] text-[#F3EFE7] py-28 md:py-40 overflow-hidden border-t border-[#F3EFE7]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:pl-20">
        {/* ERA "The Concept" Centered Monumental Uppercase Thesis */}
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#8C6849] block mb-6">
            03 / Community Experience
          </span>
          <h2 className="font-serif-display text-4xl sm:text-6xl md:text-[4.25rem] leading-[0.98] tracking-[-0.02em] uppercase font-normal">
            <span className="block overflow-hidden pb-1">
              <span className="js-split-line block">Designed as a community,</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="js-split-line block italic normal-case text-[#8C6849]">
                not just a collection of homes.
              </span>
            </span>
          </h2>
          <p className="mt-8 text-sm md:text-base text-[#F3EFE7]/70 max-w-lg mx-auto leading-relaxed">
            A private gated community comprising twenty contemporary duplex row houses across
            Row A and Row B—connected by an internal avenue, individual parking bays, and
            landscaped surroundings.
          </p>
        </div>

        {/* Layered Multi-Speed Parallax Community Compositions */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="overflow-hidden aspect-[16/10]" data-reveal="clip-left">
              <div className="w-full h-[112%] -mt-[6%]" data-parallax="10">
                <SafeImage
                  src="/images/community-walkway.jpg"
                  alt="Landscaped pedestrian walkway and shared green pocket park between Row A and Row B"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <span className="mt-3 block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F3EFE7]/60">
              01 — Internal Avenue &amp; Private Entrances
            </span>
          </div>

          <div className="lg:col-span-5 lg:mt-20 space-y-8">
            <div className="overflow-hidden aspect-[16/10]" data-reveal="clip-right">
              <div className="w-full h-[112%] -mt-[6%]" data-parallax="-6">
                <SafeImage
                  src="/images/amenity-gate.jpg"
                  alt="Gated residential entrance pavilion in stone and timber"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F3EFE7]/60">
              02 — Gated Entrance &amp; Perimeter Landscaping
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
