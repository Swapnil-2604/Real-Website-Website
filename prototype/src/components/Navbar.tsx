import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import { prefersReducedMotion } from '../motion/motionTokens';

interface NavbarProps {
  ready: boolean;
  onNavigate: (id: string) => void;
}

const MENU_ITEMS = [
  { id: 'vision', num: '01', label: 'The Vision', preview: '/images/interior-living.jpg' },
  { id: 'location', num: '02', label: 'Location', preview: '/images/amenity-garden.jpg' },
  { id: 'residences', num: '03', label: 'The Residences', preview: '/images/arch-streetscape.jpg' },
  { id: 'masterplan', num: '04', label: 'The Masterplan', preview: '/images/masterplan-topview.jpg' },
  { id: 'floor-plans', num: '05', label: 'Living Spaces', preview: '/images/interior-living.jpg' },
  { id: 'amenities', num: '06', label: 'Community & Landscape', preview: '/images/amenity-gate.jpg' },
  { id: 'architecture', num: '07', label: 'Architectural Exhibition', preview: '/images/arch-stone-timber.jpg' },
  { id: 'gallery', num: '08', label: 'Gallery', preview: '/images/hero-day.jpg' },
  { id: 'enquiry', num: '09', label: 'Private Consultation', preview: '/images/hero-evening.jpg' },
];

export function Navbar({ ready, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState(MENU_ITEMS[0].preview);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);

    if (!prefersReducedMotion() && drawerRef.current) {
      const ctx = gsap.context(() => {
        gsap.from('.menu-item-row', {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.04,
          ease: 'power3.out',
        });
      }, drawerRef);
      return () => {
        window.removeEventListener('keydown', onKey);
        ctx.revert();
      };
    }

    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          ready ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
        } ${
          scrolled
            ? 'bg-[#F3EFE7]/92 backdrop-blur-md text-[#1B1D1A] border-b border-[#D9D3C7]/70 py-3.5'
            : 'bg-transparent text-[#F3EFE7] py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-between">
          {/* Left: Minimal Menu Trigger */}
          <button
            data-testid="nav-menu-btn"
            onClick={() => setMenuOpen(true)}
            className="text-[11px] font-mono-tech uppercase tracking-[0.22em] hover:opacity-65 transition-opacity cursor-pointer"
          >
            Menu
          </button>

          {/* Center: Project Identity */}
          <button
            onClick={() => handleLink('hero')}
            className="font-serif-display text-xl md:text-2xl tracking-tight cursor-pointer"
          >
            Monolith &amp; Courtyard
          </button>

          {/* Right: Understated Actions */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => handleLink('masterplan')}
              className="hidden md:inline-block text-[11px] font-mono-tech uppercase tracking-[0.2em] border-b border-current/40 pb-0.5 hover:border-current transition-colors cursor-pointer"
            >
              Select a Residence
            </button>
            <button
              onClick={() => handleLink('enquiry')}
              className="text-[11px] font-mono-tech uppercase tracking-[0.2em] border-b border-current/40 pb-0.5 hover:border-current transition-colors cursor-pointer"
            >
              Enquire
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Menu Overlay */}
      {menuOpen && (
        <div
          ref={drawerRef}
          data-testid="nav-drawer"
          className="fixed inset-0 z-[90] bg-[#1B1D1A] text-[#F3EFE7] flex flex-col justify-between p-6 md:p-12 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-[#F3EFE7]/15 pb-5">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#F3EFE7]/60">
              Monolith &amp; Courtyard — Architectural Index
            </span>
            <button
              data-testid="nav-close-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] hover:text-[#8C6849] cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl w-full mx-auto">
            <nav className="lg:col-span-7 flex flex-col">
              {MENU_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onMouseEnter={() => setHoveredPreview(item.preview)}
                  onClick={() => handleLink(item.id)}
                  className="menu-item-row flex items-baseline gap-5 text-left py-2.5 border-b border-[#F3EFE7]/10 group cursor-pointer"
                >
                  <span className="font-mono-tech text-xs text-[#8C6849]">
                    {item.num}
                  </span>
                  <span className="font-serif-display text-2xl sm:text-3xl md:text-4xl tracking-tight group-hover:text-[#8C6849] group-hover:translate-x-2 transition-all">
                    {item.label}
                  </span>
                </button>
              ))}
            </nav>

            {/* Desktop Menu Architectural Preview */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden bg-[#262824]">
                <img
                  src={hoveredPreview}
                  alt="Architectural preview"
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              </div>
              <p className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#F3EFE7]/50">
                20 Contemporary Duplex Row Houses · Row A &amp; Row B
              </p>
            </div>
          </div>

          <div className="border-t border-[#F3EFE7]/15 pt-5 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono-tech text-[#F3EFE7]/55">
            <span>ROW A (A-01–A-10) · ROW B (B-01–B-10)</span>
            <span>GATED RESIDENTIAL ENCLAVE</span>
          </div>
        </div>
      )}
    </>
  );
}
