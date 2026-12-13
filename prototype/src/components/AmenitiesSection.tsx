import { SafeImage } from './SafeImage';

const COMMUNITY_CHAPTERS = [
  {
    num: '01',
    title: 'Gated Community Entry',
    tag: 'Confirmed Site Feature',
    description:
      'Controlled perimeter access for all twenty residences, creating a quiet, private residential enclave.',
    image: '/images/amenity-gate.jpg',
  },
  {
    num: '02',
    title: 'Landscaped Surroundings',
    tag: 'Confirmed Site Feature',
    description:
      'Green perimeter buffers, shaded walking paths, and front-yard planting integrated around both rows.',
    image: '/images/amenity-garden.jpg',
  },
  {
    num: '03',
    title: 'Internal Access Avenue & Private Parking',
    tag: 'Confirmed Site Feature',
    description:
      'A calm paved internal road separating Row A and Row B, with dedicated covered parking integrated into every plot.',
    image: '/images/arch-streetscape.jpg',
  },
];

export function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="relative bg-[#F3EFE7] text-[#1B1D1A] py-24 md:py-36 border-b border-[#D9D3C7]"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="max-w-3xl mb-16 md:mb-24" data-reveal="line">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8C6849] block mb-3">
            06 / Community &amp; Grounds
          </span>
          <h2 className="font-serif-display text-4xl sm:text-6xl leading-[0.98] tracking-tight font-normal">
            Grounded Community{' '}
            <span className="italic text-[#8C6849]">Living.</span>
          </h2>
          <p className="mt-4 text-xs font-mono-tech text-[#5C5B55]">
            Displaying confirmed site layout features only. Additional amenities await client confirmation.
          </p>
        </div>

        {/* Image-Led Alternating Asymmetric Diptychs */}
        <div className="space-y-20 md:space-y-28">
          {COMMUNITY_CHAPTERS.map((item, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={item.num}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-8 overflow-hidden aspect-[16/10] ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                  data-reveal={reverse ? 'clip-right' : 'clip-left'}
                >
                  <div className="w-full h-[112%] -mt-[6%]" data-parallax="8">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-4 ${reverse ? 'lg:order-1' : ''}`}
                  data-reveal="line"
                >
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8C6849] block mb-3">
                    {item.num} · {item.tag}
                  </span>
                  <h3 className="font-serif-display text-3xl md:text-4xl font-normal">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm md:text-base text-[#5C5B55] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
