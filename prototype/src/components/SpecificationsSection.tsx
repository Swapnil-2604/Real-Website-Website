const VERIFIED_SPECS = [
  { label: 'Total Residences', value: '20 Contemporary Duplex Row Houses' },
  { label: 'Site Organization', value: 'Row A (A-01 to A-10) & Row B (B-01 to B-10)' },
  { label: 'Community Layout', value: 'Gated Residential Enclave · Internal Access Road' },
  { label: 'Parking & Arrival', value: 'Individual Private Parking & Private House Entrances' },
  {
    label: 'Architectural Direction',
    value: 'Modern Geometric Facades, Stone Finishes, Wooden Accents & Glass Balconies',
  },
];

const PENDING_SPECS = [
  { label: 'House Configuration', value: '[Pending Client Confirmation]' },
  { label: 'Plot / Carpet / Built-Up Area', value: '[Pending Client Confirmation]' },
  { label: 'Material & Fixture Brands', value: '[Pending Client Specification Sheet]' },
  { label: 'RERA Registration & Possession', value: '[Pending Client Legal Details]' },
];

export function SpecificationsSection() {
  return (
    <section
      id="specifications"
      className="relative bg-[#F3EFE7] text-[#1B1D1A] py-24 md:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5" data-reveal="line">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8C6849] block mb-3">
              08 / Project Details
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.0] tracking-tight font-normal">
              Architectural <span className="italic text-[#8C6849]">Specifications.</span>
            </h2>
            <p className="mt-5 text-sm text-[#5C5B55] leading-relaxed max-w-sm">
              Only confirmed project structure and observed architectural direction are
              published. Unverified figures remain marked pending client verification.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-12" data-reveal="line">
            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#4A5D4E] block mb-4">
                Confirmed Project &amp; Architectural Direction
              </span>
              <div className="border-t border-[#D9D3C7] divide-y divide-[#D9D3C7]">
                {VERIFIED_SPECS.map((row) => (
                  <div
                    key={row.label}
                    className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <span className="font-mono-tech text-xs text-[#5C5B55]">
                      {row.label}
                    </span>
                    <span className="font-serif-display text-xl sm:text-2xl sm:text-right max-w-md">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8C6849] block mb-4">
                Awaiting Client Specification Sheet
              </span>
              <div className="border-t border-[#D9D3C7] divide-y divide-[#D9D3C7]">
                {PENDING_SPECS.map((row) => (
                  <div
                    key={row.label}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <span className="font-mono-tech text-xs text-[#5C5B55]">
                      {row.label}
                    </span>
                    <span className="font-mono-tech text-xs text-[#8C6849]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
