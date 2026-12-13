import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SafeImage } from './SafeImage';

const LOCATION_CATEGORIES = [
  {
    id: 'roads',
    title: 'Roads & Highway Corridor',
    status: 'Pending Client Verification',
    detail:
      'Reference note in project brief mentions highway connectivity near the Gahunje corridor. Exact junction names and drive times await client confirmation.',
  },
  {
    id: 'education',
    title: 'Educational Institutions',
    status: 'Pending Client Verification',
    detail:
      'Verified schools and university campuses will be populated once final site coordinates are confirmed.',
  },
  {
    id: 'hospitals',
    title: 'Hospitals & Healthcare',
    status: 'Pending Client Verification',
    detail:
      'Verified multi-specialty hospitals and emergency routes await client location sheet.',
  },
  {
    id: 'lifestyle',
    title: 'Retail & Key Landmarks',
    status: 'Pending Client Verification',
    detail:
      'Verified lifestyle, retail, and landmark destinations will be added upon client confirmation.',
  },
];

export function LocationSection() {
  const [openId, setOpenId] = useState<string>('roads');

  return (
    <section
      id="location"
      className="relative bg-[#E8E3D9] text-[#1B1D1A] border-t border-[#D9D3C7]"
    >
      {/* Full-Width Panoramic Landscape with Cinematic Reveal */}
      <div className="relative h-[62vh] min-h-[420px] overflow-hidden bg-[#1B1D1A]" data-reveal="clip-center">
        <div className="w-full h-[116%] -mt-[8%]" data-parallax="12">
          <div className="w-full h-full" data-reveal="scale-crop">
            <SafeImage
              src="/images/amenity-garden.jpg"
              alt="Shaded landscaped perimeter and stone-paved pathway"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B1D1A]/85 via-[#1B1D1A]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 max-w-[1440px] mx-auto px-5 md:px-10 pb-12 md:pb-16 text-[#F3EFE7]">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#E8DFD1]/80 block mb-3">
            03 / Location
          </span>
          <h2
            className="font-serif-display text-5xl sm:text-7xl md:text-[5rem] leading-[0.92] tracking-[-0.02em] font-normal"
            data-reveal="line"
          >
            Secluded Within. <br />
            <span className="italic text-[#E8DFD1]">Connected Beyond.</span>
          </h2>
        </div>
      </div>

      {/* Visual Connectivity Diagram + Verified-Only Index */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Minimal Architectural Connectivity Schematic */}
          <div className="lg:col-span-5" data-reveal="line">
            <div className="aspect-square max-w-sm mx-auto lg:mx-0 relative flex items-center justify-center">
              <svg viewBox="0 0 360 360" className="w-full h-full" aria-label="Connectivity schematic pending verification">
                <circle cx="180" cy="180" r="150" fill="none" stroke="#D9D3C7" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="180" cy="180" r="102" fill="none" stroke="#BDB5A7" strokeWidth="1" />
                <circle cx="180" cy="180" r="54" fill="none" stroke="#8C6849" strokeWidth="1" />
                <line x1="180" y1="20" x2="180" y2="340" stroke="#D9D3C7" strokeWidth="0.8" />
                <line x1="20" y1="180" x2="340" y2="180" stroke="#D9D3C7" strokeWidth="0.8" />

                {/* Center Site Node */}
                <circle cx="180" cy="180" r="8" fill="#1B1D1A" />
                <text x="180" y="206" textAnchor="middle" fill="#1B1D1A" fontSize="10" fontFamily="IBM Plex Mono" letterSpacing="2">
                  SITE ENCLAVE
                </text>

                {/* Pending Radial Nodes */}
                <circle cx="180" cy="30" r="4" fill="#8C6849" />
                <text x="180" y="16" textAnchor="middle" fill="#5C5B55" fontSize="9" fontFamily="IBM Plex Mono">
                  HIGHWAY CORRIDOR (TBD)
                </text>

                <circle cx="330" cy="180" r="4" fill="#8C6849" />
                <text x="275" y="170" textAnchor="middle" fill="#5C5B55" fontSize="9" fontFamily="IBM Plex Mono">
                  RETAIL (TBD)
                </text>

                <circle cx="180" cy="330" r="4" fill="#8C6849" />
                <text x="180" y="352" textAnchor="middle" fill="#5C5B55" fontSize="9" fontFamily="IBM Plex Mono">
                  SCHOOLS (TBD)
                </text>

                <circle cx="30" cy="180" r="4" fill="#8C6849" />
                <text x="82" y="170" textAnchor="middle" fill="#5C5B55" fontSize="9" fontFamily="IBM Plex Mono">
                  HOSPITALS (TBD)
                </text>
              </svg>
            </div>
            <p className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8C6849]">
              Connectivity diagram — exact distances pending client verification
            </p>
          </div>

          {/* Right: Editorial Accordion */}
          <div className="lg:col-span-7 border-t border-[#D9D3C7] divide-y divide-[#D9D3C7]">
            {LOCATION_CATEGORIES.map((cat) => {
              const isOpen = openId === cat.id;
              return (
                <div key={cat.id} className="py-5">
                  <button
                    onClick={() => setOpenId(isOpen ? '' : cat.id)}
                    className="w-full flex items-center justify-between text-left cursor-pointer group"
                  >
                    <div>
                      <span className="font-serif-display text-2xl md:text-3xl group-hover:text-[#8C6849] transition-colors">
                        {cat.title}
                      </span>
                      <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8C6849] mt-1">
                        {cat.status}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5C5B55] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#5C5B55] leading-relaxed max-w-xl">
                      {cat.detail}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
