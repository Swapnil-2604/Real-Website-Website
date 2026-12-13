import { SafeImage } from './SafeImage';

export function ProjectIntroSection() {
  return (
    <section
      id="vision"
      className="relative bg-[#F3EFE7] text-[#1B1D1A] scroll-mt-20 pt-28 md:pt-36 pb-28 md:pb-44 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Oversized Editorial Statement */}
        <div className="max-w-5xl" data-reveal="line">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8C6849] block mb-6">
            02 / The Vision
          </span>
          <h2 className="font-serif-display text-5xl sm:text-7xl md:text-[5.5rem] leading-[0.93] tracking-[-0.025em] font-normal">
            A quieter expression of{' '}
            <span className="italic text-[#8C6849]">contemporary living.</span>
          </h2>
        </div>

        {/* Architectural Hairline Divider */}
        <div className="my-14 md:my-20 h-px w-full bg-[#D9D3C7]" data-reveal="draw" />

        {/* Asymmetric Editorial Image Dialogue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Tall Portrait Courtyard Threshold */}
          <div className="lg:col-span-4 lg:mt-24">
            <div className="overflow-hidden aspect-[3/4]" data-reveal="clip">
              <div className="w-full h-[112%] -mt-[6%]" data-parallax="10">
                <SafeImage
                  src="/images/exhibition-courtyard.jpg"
                  alt="Private courtyard garden viewed through timber-framed glass doors"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="mt-3.5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5C5B55]">
              <span>01 — Courtyard Threshold</span>
              <span>Prototype Concept</span>
            </div>
          </div>

          {/* Wide Interior + Unboxed Editorial Copy Below (Staggered Reveal + Counter-Parallax) */}
          <div className="lg:col-span-8 lg:pl-6">
            <div
              className="overflow-hidden aspect-[16/10]"
              data-reveal="clip-right"
              data-reveal-delay="0.16"
            >
              <div className="w-full h-[112%] -mt-[6%]" data-parallax="-6">
                <SafeImage
                  src="/images/interior-living.jpg"
                  alt="Duplex living space opening onto private landscaped courtyard"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Unboxed Editorial Copy & Spatial Metrics */}
            <div
              className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
              data-reveal="line"
            >
              <div className="md:col-span-7">
                <p className="text-base md:text-lg text-[#5C5B55] leading-relaxed">
                  Twenty private duplex row houses arranged across Row A and Row B inside a
                  gated community—each with its own entrance, individual parking, and
                  landscaped surroundings.
                </p>
              </div>

              <div
                className="md:col-span-5 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-[#D9D3C7] md:pl-8 grid grid-cols-3 gap-4"
                data-reveal="stagger-group"
              >
                <div data-stagger-item="">
                  <span className="font-serif-display text-3xl md:text-4xl block">20</span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#5C5B55]">
                    Duplexes
                  </span>
                </div>
                <div data-stagger-item="">
                  <span className="font-serif-display text-3xl md:text-4xl block">A · B</span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#5C5B55]">
                    Rows
                  </span>
                </div>
                <div data-stagger-item="">
                  <span className="font-serif-display text-3xl md:text-4xl block">01</span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#5C5B55]">
                    Gate
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
