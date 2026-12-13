import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RESIDENCES, type Residence } from './data/residences';
import { initScrollChoreography, prefersReducedMotion } from './motion/motionTokens';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { ScrollProgressRuler } from './components/ScrollProgressRuler';
import { HeroSection } from './components/HeroSection';
import { ProjectIntroSection } from './components/ProjectIntroSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { LocationSection } from './components/LocationSection';
import { InteractiveMasterplanSection } from './components/InteractiveMasterplanSection';
import { FloorPlanExplorerSection } from './components/FloorPlanExplorerSection';
import { ThreeReasonsSection } from './components/ThreeReasonsSection';
import { GallerySection } from './components/GallerySection';
import { EnquirySection } from './components/EnquirySection';
import { PropertyDetailDrawer } from './components/PropertyDetailDrawer';
import { ComparisonModal } from './components/ComparisonModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [ready, setReady] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState<Residence | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [preferredUnitId, setPreferredUnitId] = useState<string>('');
  const lenisRef = useRef<Lenis | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion() || isTouch) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const cleanup = initScrollChoreography(mainRef.current);
    const refresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', refresh);
    const timer = setTimeout(refresh, 350);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', refresh);
      cleanup();
    };
  }, [ready]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const toggleCompare = useCallback((id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  }, []);

  const handleRequestPricing = useCallback(
    (unitId: string) => {
      setPreferredUnitId(unitId);
      setSelectedUnit(null);
      setCompareOpen(false);
      setTimeout(() => scrollToSection('enquiry'), 120);
    },
    [scrollToSection]
  );

  const comparedUnits = useMemo(
    () => RESIDENCES.filter((r) => compareIds.includes(r.id)),
    [compareIds]
  );

  return (
    <div className="min-h-screen bg-[#1B1D1A] text-[#1B1D1A]">
      {!ready && <Preloader onComplete={() => setReady(true)} />}

      <Navbar ready={ready} onNavigate={scrollToSection} />
      <ScrollProgressRuler />

      <main ref={mainRef}>
        <HeroSection
          ready={ready}
          onExploreMasterplan={() => scrollToSection('masterplan')}
        />
        <ProjectIntroSection />
        <AmenitiesSection />
        <ArchitectureSection ready={ready} onEnquire={() => scrollToSection('enquiry')} />
        <LocationSection />
        <InteractiveMasterplanSection
          selectedUnit={selectedUnit}
          compareIds={compareIds}
          onSelectUnit={(u) => setSelectedUnit(u)}
          onToggleCompare={toggleCompare}
          onOpenCompareModal={() => setCompareOpen(true)}
        />
        <FloorPlanExplorerSection />
        <ThreeReasonsSection />
        <GallerySection />
        <EnquirySection preferredUnitId={preferredUnitId} />
      </main>

      <footer
        data-nav-theme="dark"
        className="bg-[#1B1D1A] text-[#F3EFE7]/55 py-10 px-5 md:px-10 border-t border-[#F3EFE7]/10"
      >
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-tech uppercase tracking-[0.18em]">
          <span>MONOLITH &amp; COURTYARD — PHASE 4 EXPERIENCE RECREATION</span>
          <button
            onClick={() => scrollToSection('hero')}
            className="hover:text-[#F3EFE7] transition-colors cursor-pointer"
          >
            Back to Top ↑
          </button>
        </div>
      </footer>

      <PropertyDetailDrawer
        unit={selectedUnit}
        isCompared={selectedUnit ? compareIds.includes(selectedUnit.id) : false}
        onClose={() => setSelectedUnit(null)}
        onToggleCompare={toggleCompare}
        onRequestPricing={handleRequestPricing}
      />

      <ComparisonModal
        open={compareOpen}
        units={comparedUnits}
        onClose={() => setCompareOpen(false)}
        onRemove={toggleCompare}
        onRequestPricing={handleRequestPricing}
      />
    </div>
  );
}

export default App;
