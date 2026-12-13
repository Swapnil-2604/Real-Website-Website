import { SafeImage } from './SafeImage';

interface ResidencesSectionProps {
  onSelectMasterplan: () => void;
}

export function ResidencesSection({ onSelectMasterplan }: ResidencesSectionProps) {
  return (
    <section
      id="residences"
      className="relative bg-[#1B1D1A] text-[#F3EFE7] py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-24" data-reveal="line">
          <div className="lg:col-span-8">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8C6849] block mb-4">
              04 / The Residences
            </span>
            <h2 className="font-serif-display text-5xl sm:text-7xl md:text-[5.25rem] leading-[0.92] tracking-[-0.025em] font-normal">
              Contemporary Duplex{' '}
              <span className="italic text-[#E8DFD1]">Architecture.</span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm md:text-base text-[#F3EFE7]/75 leading-relaxed">
              Modern geometric elevations pairing textured stone finishes with warm wooden
              accents, glass balcony railings, and private ground-level entrances.
            </p>
          </div>
        </div>

        {/* Varied Portrait + Landscape Architectural Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Tall 3:4 Portrait Corner Elevation */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden aspect-[3/4] bg-[#262824]" data-reveal="clip">
              <div className="w-full h-[112%] -mt-[6%]" data-parallax="10">
                <SafeImage
                  src="/images/residences-elevation.jpg"
                  alt="Corner duplex elevation with stone finish, timber soffits, and glass balcony"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F3EFE7]/55">
              01 — Corner Elevation &amp; Cantilevered Balcony
            </p>
          </div>

          {/* Right: Streetscape Landscape + Material Detail + Transition to Masterplan */}
          <div className="lg:col-span-7 space-y-12">
            <div className="overflow-hidden aspect-[16/10] bg-[#262824]" data-reveal="clip-left">
              <div className="w-full h-[112%] -mt-[6%]" data-parallax="8">
                <SafeImage
                  src="/images/arch-streetscape.jpg"
                  alt="Internal access avenue flanked by Row A and Row B duplexes"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
              <div className="sm:col-span-5 overflow-hidden aspect-[4/3] bg-[#262824]" data-reveal="clip-right">
                <div className="w-full h-full" data-reveal="scale-crop">
                  <SafeImage
                    src="/images/residences-balcony-terrace.jpg"
                    alt="Upper-floor glass-railed balcony terrace with warm teak timber soffit"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="sm:col-span-7 space-y-5" data-reveal="line">
                <h3 className="font-serif-display text-3xl md:text-4xl font-normal">
                  Twenty Plots. Two Quiet Rows.
                </h3>
                <p className="text-sm text-[#F3EFE7]/70 leading-relaxed">
                  Every residence from A-01 to B-10 shares a cohesive architectural
                  language while offering distinct corner or mid-row orientation along the
                  internal road.
                </p>
                <button
                  onClick={onSelectMasterplan}
                  className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#E8DFD1] border-b border-[#8C6849] pb-1 hover:text-[#8C6849] transition-colors cursor-pointer"
                >
                  Enter Site Masterplan ↓
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Architectural Arch Transition into #masterplan (#F3EFE7) */}
      <div className="absolute bottom-0 inset-x-0 z-20 pointer-events-none leading-none">
        <svg
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          className="w-full h-6 md:h-9 fill-[#F3EFE7]"
        >
          <path d="M0,44 L0,20 Q720,-18 1440,20 L1440,44 Z" />
        </svg>
      </div>
    </section>
  );
}
