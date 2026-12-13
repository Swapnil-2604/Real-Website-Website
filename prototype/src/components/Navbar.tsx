import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { prefersReducedMotion } from '../motion/motionTokens';
import { useFocusTrap } from '../hooks/useFocusTrap';

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  ready: boolean;
  onNavigate: (id: string) => void;
}

const MENU_ITEMS = [
  { id: 'hero', num: '01', label: 'The Opening', preview: '/images/hero-day.jpg' },
  { id: 'storytelling', num: '02', label: 'Architectural Story', preview: '/images/interior-living.jpg' },
  { id: 'community', num: '03', label: 'Community', preview: '/images/community-walkway.jpg' },
  { id: 'architecture', num: '04', label: 'Architecture', preview: '/images/arch-circular-facade.jpg' },
  { id: 'location', num: '05', label: 'Real-Life Location', preview: '/images/location-surroundings.jpg' },
  { id: 'masterplan', num: '06', label: 'Residence Discovery', preview: '/images/masterplan-topview.jpg' },
  { id: 'reasons', num: '07', label: 'Three Reasons', preview: '/images/reason-geometric-facade.jpg' },
  { id: 'gallery', num: '08', label: 'Gallery', preview: '/images/residences-balcony-terrace.jpg' },
  { id: 'enquiry', num: '09', label: 'Private Consultation', preview: '/images/enquiry-dusk-pavilion.jpg' },
];

export function Navbar({ ready, onNavigate }: NavbarProps) {
  const [isLightBg, setIsLightBg] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState(MENU_ITEMS[0].preview);
  const drawerRef = useRef<HTMLDivElement>(null);
  const crestSpinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !crestSpinRef.current) return;
    let extraRotation = 0;
    const setRot = gsap.quickSetter(crestSpinRef.current, 'rotation', 'deg');

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const velocityBoost = Math.min(2.5, Math.max(-2.5, self.getVelocity() / 450));
          extraRotation += velocityBoost;
          setRot(extraRotation);
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const checkTheme = () => {
      // Sample which section sits under top nav (y = 36)
      const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      let activeTheme = 'dark';
      sections.forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= 48 && r.bottom >= 48) {
          activeTheme = sec.dataset.navTheme || 'dark';
        }
      });
      setIsLightBg(activeTheme === 'light');
      setScrolled(window.scrollY > 40);
    };

    checkTheme();
    window.addEventListener('scroll', checkTheme, { passive: true });
    window.addEventListener('nav-theme-sync', checkTheme);
    return () => {
      window.removeEventListener('scroll', checkTheme);
      window.removeEventListener('nav-theme-sync', checkTheme);
    };
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useFocusTrap(menuOpen, drawerRef, closeMenu);

  useEffect(() => {
    if (!menuOpen) return;

    if (!prefersReducedMotion() && drawerRef.current) {
      const ctx = gsap.context(() => {
        gsap.from('.menu-item-row', {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: 'power3.out',
        });
      }, drawerRef);
      return () => ctx.revert();
    }
  }, [menuOpen]);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Persistent ERA-Style Corner Chrome (Compact Scrolled Backdrop on Mobile) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-500 ${
          ready ? 'opacity-100' : 'opacity-0'
        } ${isLightBg ? 'text-[#1B1D1A]' : 'text-[#F3EFE7]'} ${
          scrolled
            ? isLightBg
              ? 'bg-[#F3EFE7]/92 backdrop-blur-md border-b border-[#D9D3C7]/60 md:bg-transparent md:backdrop-blur-none md:border-b-0'
              : 'bg-[#1B1D1A]/90 backdrop-blur-md border-b border-[#F3EFE7]/10 md:bg-transparent md:backdrop-blur-none md:border-b-0'
            : ''
        }`}
      >
        <div className="px-5 md:px-10 py-3 md:pt-7 md:pb-0 flex items-center md:items-start justify-between">
          {/* Top-Left: Rotating Circular Emblem + Monogram */}
          <button
            onClick={() => handleLink('hero')}
            aria-label="Monolith & Courtyard Home"
            className="pointer-events-auto relative w-14 h-14 md:w-16 md:h-16 flex items-center justify-center group cursor-pointer"
          >
            <div ref={crestSpinRef} className="w-full h-full will-change-transform">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full animate-[spin_28s_linear_infinite] motion-reduce:animate-none"
              >
                <defs>
                  <path
                    id="emblemCircle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="8.5"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="2.4"
                >
                  <textPath href="#emblemCircle">
                    MONOLITH · COURTYARD · 20 ·
                  </textPath>
                </text>
              </svg>
            </div>
            <span className="absolute font-serif-display text-base md:text-lg">
              M
            </span>
          </button>

          {/* Top-Right: Compact Stacked Actions (ERA-style) */}
          <div className="pointer-events-auto flex flex-col items-end gap-1.5 text-right">
            <button
              onClick={() => handleLink('masterplan')}
              className="font-serif-display text-lg md:text-xl leading-none border-b border-current pb-0.5 hover:opacity-70 transition-opacity cursor-pointer"
            >
              Select a Residence
            </button>
            <div className="flex items-center gap-4 mt-1">
              <button
                onClick={() => handleLink('enquiry')}
                className="font-mono-tech text-[10px] uppercase tracking-[0.22em] hover:opacity-65 transition-opacity cursor-pointer"
              >
                Enquire
              </button>
              <button
                data-testid="nav-menu-btn"
                onClick={() => setMenuOpen(true)}
                className="font-mono-tech text-[10px] uppercase tracking-[0.22em] hover:opacity-65 transition-opacity cursor-pointer"
              >
                Menu
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Menu Overlay */}
      {menuOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          data-testid="nav-drawer"
          className="fixed inset-0 z-[90] bg-[#1B1D1A] text-[#F3EFE7] flex flex-col justify-between p-6 md:p-12 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-[#F3EFE7]/15 pb-5">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#F3EFE7]/60">
              Monolith &amp; Courtyard — Index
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

            <div className="hidden lg:block lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden bg-[#262824]">
                <img
                  src={hoveredPreview}
                  alt="Architectural preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#F3EFE7]/50">
                20 Contemporary Duplex Row Houses · Row A &amp; Row B
              </p>
            </div>
          </div>

          <div className="border-t border-[#F3EFE7]/15 pt-5 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono-tech text-[#F3EFE7]/55">
            <span>ROW A (A-01–A-10) · ROW B (B-01–B-10)</span>
            <span>GATED RESIDENTIAL COMMUNITY</span>
          </div>
        </div>
      )}
    </>
  );
}
