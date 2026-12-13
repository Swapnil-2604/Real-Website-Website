import { SafeImage } from './SafeImage';

const PLACEHOLDER_NODES = [
  { label: '[HIGHWAY CORRIDOR]', dist: 'PENDING' },
  { label: '[TRANSIT ACCESS]', dist: 'PENDING' },
  { label: '[SCHOOLS]', dist: 'PENDING' },
  { label: '[HEALTHCARE]', dist: 'PENDING' },
  { label: '[RETAIL & LIFESTYLE]', dist: 'PENDING' },
];

export function LocationSection() {
  return (
    <section
      id="location"
      data-nav-theme="dark"
      className="relative bg-[#1B1D1A] text-[#F3EFE7] py-28 md:py-40 overflow-hidden"
    >
      {/* Subtle Atmospheric Landscape Backdrop */}
      <div className="absolute inset-0 opacity-22 pointer-events-none">
        <div className="w-full h-[115%] -mt-[7%]" data-parallax="10">
          <SafeImage
            src="/images/location-surroundings.jpg"
            alt="Low-density residential enclave surrounded by mature trees and landscaped avenues"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 xl:pl-20 text-center">
        <div data-reveal="line">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#8C6849] block mb-4">
            05 / Real-Life Location
          </span>
          <h2 className="font-serif-display text-5xl sm:text-7xl md:text-[6rem] leading-[0.88] tracking-[-0.03em] uppercase font-normal">
            [Project Location]
            <span className="block italic normal-case text-[#E8DFD1] mt-2">
              Connected &amp; Secluded
            </span>
          </h2>
          <p className="mt-6 text-xs md:text-sm font-mono-tech uppercase tracking-[0.18em] text-[#F3EFE7]/65 max-w-xl mx-auto">
            Site coordinates, nearby landmarks, and travel times are pending client verification.
          </p>
        </div>

        {/* ERA-Style Horizontal Node & Schematic Track (Strict Placeholder Only) */}
        <div className="mt-20 md:mt-28 max-w-5xl mx-auto" data-reveal="line">
          <div className="relative">
            <div
              className="hidden md:block absolute top-1/2 left-8 right-8 h-px bg-[#F3EFE7]/25 -translate-y-1/2"
              data-reveal="draw"
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 relative z-10">
              {PLACEHOLDER_NODES.map((node) => (
                <div key={node.label} className="flex flex-col items-center gap-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#F3EFE7]">
                    {node.label}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8C6849] ring-4 ring-[#1B1D1A]" />
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#F3EFE7]/55">
                    {node.dist}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
