import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { SafeImage } from './SafeImage';

type GalleryCategory = 'All' | 'Exterior' | 'Interior' | 'Details' | 'Site Plan';

const GALLERY_ITEMS = [
  {
    id: 'g1',
    num: '01',
    title: 'Geometric Facade — Stone, Timber & Glass',
    category: 'Exterior' as const,
    image: '/images/arch-circular-facade.jpg',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'g2',
    num: '02',
    title: 'Living & Landscaped Courtyard Threshold',
    category: 'Interior' as const,
    image: '/images/interior-living.jpg',
    span: 'md:col-span-5 md:mt-12',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'g3',
    num: '03',
    title: 'Double-Height Staircase Atrium & Stone Wall',
    category: 'Interior' as const,
    image: '/images/gallery-staircase-atrium.jpg',
    span: 'md:col-span-5',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g4',
    num: '04',
    title: 'Landscaped Community Walkway & Pocket Park',
    category: 'Exterior' as const,
    image: '/images/community-walkway.jpg',
    span: 'md:col-span-7 md:mt-8',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'g5',
    num: '05',
    title: 'Vertical Teak Louvers & Stone Cladding Detail',
    category: 'Details' as const,
    image: '/images/arch-timber-louver-portrait.jpg',
    span: 'md:col-span-5',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g6',
    num: '06',
    title: '20-Residence Top-View Community Layout',
    category: 'Site Plan' as const,
    image: '/images/masterplan-topview.jpg',
    span: 'md:col-span-7 md:mt-10',
    aspect: 'aspect-[16/10]',
  },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items = useMemo(
    () =>
      filter === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  useFocusTrap(lightboxIdx !== null, lightboxRef, closeLightbox);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev !== null ? (prev + 1) % items.length : null));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) =>
          prev !== null ? (prev - 1 + items.length) % items.length : null
        );
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, items.length]);

  return (
    <section
      id="gallery"
      data-nav-theme="dark"
      className="relative bg-[#1B1D1A] text-[#F3EFE7] py-24 md:py-36 border-t border-[#F3EFE7]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:pl-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#F3EFE7]/15 pb-6 mb-14">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8C6849] block mb-2">
              09 / Gallery
            </span>
            <h2 className="font-serif-display text-4xl md:text-6xl tracking-tight uppercase font-normal">
              Architectural <span className="italic normal-case text-[#E8DFD1]">Folio.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-6">
            {(['All', 'Exterior', 'Interior', 'Details', 'Site Plan'] as const).map((cat) => (
              <button
                key={cat}
                data-testid={`gallery-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => {
                  setFilter(cat);
                  setLightboxIdx(null);
                }}
                className={`text-xs font-mono-tech uppercase tracking-[0.16em] pb-1 border-b-2 transition-colors cursor-pointer ${
                  filter === cat
                    ? 'border-[#8C6849] text-[#F3EFE7]'
                    : 'border-transparent text-[#F3EFE7]/55 hover:text-[#F3EFE7]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Unobstructed Photography Grid with Captions Placed Cleanly Beneath */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14 items-start">
          {items.map((item, idx) => (
            <button
              key={item.id}
              data-testid={`gallery-item-${item.id}`}
              onClick={() => setLightboxIdx(idx)}
              className={`${item.span} group text-left cursor-pointer`}
            >
              <div className={`w-full overflow-hidden bg-[#262824] ${item.aspect}`} data-reveal="clip">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-[#F3EFE7]/15 pb-2.5">
                <p className="font-serif-display text-xl md:text-2xl text-[#F3EFE7] group-hover:text-[#8C6849] transition-colors">
                  {item.title}
                </p>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#F3EFE7]/55 shrink-0">
                  {item.num} · {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && lightboxIdx !== null && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image lightbox"
          data-testid="gallery-lightbox"
          className="fixed inset-0 z-[95] bg-[#1B1D1A]/96 backdrop-blur-md flex flex-col justify-between p-6"
          onClick={() => setLightboxIdx(null)}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-xs text-[#F3EFE7]/70 uppercase tracking-[0.18em]">
              {activeItem.num} · {activeItem.category} · {lightboxIdx + 1} / {items.length}
            </span>
            <button
              data-testid="lightbox-close"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#F3EFE7] hover:text-[#8C6849] cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="my-auto max-w-5xl mx-auto w-full flex items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() =>
                setLightboxIdx((lightboxIdx - 1 + items.length) % items.length)
              }
              aria-label="Previous image"
              className="p-3 text-[#F3EFE7]/75 hover:text-[#F3EFE7] cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="w-full max-h-[75vh] object-contain"
            />
            <button
              onClick={() => setLightboxIdx((lightboxIdx + 1) % items.length)}
              aria-label="Next image"
              className="p-3 text-[#F3EFE7]/75 hover:text-[#F3EFE7] cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <p className="text-center font-serif-display text-2xl text-[#F3EFE7]">
            {activeItem.title}
          </p>
        </div>
      )}
    </section>
  );
}
