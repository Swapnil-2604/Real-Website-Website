import { SafeImage } from './SafeImage';

export function AmenitiesSection() {
  return (
    <section
      id="community"
      data-nav-theme="light"
      className="relative bg-[#F3EFE7] text-[#1B1D1A] py-28 md:py-40 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:pl-20">
        {/* ERA "The Concept" Centered Monumental Uppercase Thesis */}
        <div className="max-w-4xl mx-auto text-center" data-reveal="line">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#5C5B55] block mb-6">
            03 / Community Experience
          </span>
          <h2 className="font-serif-display text-4xl sm:text-6xl md:text-[4.25rem] leading-[0.98] tracking-[-0.02em] uppercase font-normal">
            Designed as a community,{' '}
            <span className="italic normal-case text-[#8C6849]">
              not just a collection of homes.
            </span>
          </h2>
          <p className="mt-8 text-sm md:text-base text-[#5C5B55] max-w-lg mx-auto leading-relaxed">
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
            <span className="mt-3 block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5C5B55]">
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
            <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5C5B55]">
              02 — Gated Entrance &amp; Perimeter Landscaping
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
