import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../motion/motionTokens';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'storytelling',
  'community',
  'architecture',
  'location',
  'masterplan',
  'floor-plans',
  'reasons',
  'gallery',
  'enquiry',
  'footer',
] as const;

export function ScrollProgressRuler() {
  const [pct, setPct] = useState(0);
  const [sectionIdx, setSectionIdx] = useState(1);
  const [isLightBg, setIsLightBg] = useState(false);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateActiveState = () => {
      const midY = window.innerHeight * 0.5;

      // Update theme contrast
      const themed = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      let activeTheme = 'dark';
      themed.forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= midY && r.bottom >= midY) {
          activeTheme = sec.dataset.navTheme || 'dark';
        }
      });
      setIsLightBg(activeTheme === 'light');

      // Update numeric index (01 - 11)
      let current = 1;
      SECTION_IDS.forEach((id, idx) => {
        const el = id === 'footer' ? document.querySelector('footer') : document.getElementById(id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= midY) {
          current = idx + 1;
        }
      });
      setSectionIdx(current);
    };

    if (prefersReducedMotion()) {
      const onScroll = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100)));
        setPct(p);
        if (fillRef.current) fillRef.current.style.height = `${p}%`;
        updateActiveState();
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = Math.round(self.progress * 100);
          setPct(p);
          if (fillRef.current) {
            fillRef.current.style.height = `${self.progress * 100}%`;
          }
          updateActiveState();
        },
      });
    });

    updateActiveState();
    window.addEventListener('nav-theme-sync', updateActiveState);
    return () => {
      window.removeEventListener('nav-theme-sync', updateActiveState);
      ctx.revert();
    };
  }, []);

  return (
    <aside
      aria-hidden="true"
      className={`hidden xl:flex fixed left-7 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3.5 pointer-events-none transition-colors duration-500 ${
        isLightBg ? 'text-[#1B1D1A]' : 'text-[#F3EFE7]'
      }`}
    >
      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8C6849] font-medium">
        {String(sectionIdx).padStart(2, '0')}
      </span>

      <div
        className={`w-px h-24 relative overflow-hidden ${
          isLightBg ? 'bg-[#1B1D1A]/20' : 'bg-[#F3EFE7]/20'
        }`}
      >
        <div
          ref={fillRef}
          className="w-full bg-[#8C6849] will-change-[height]"
          style={{ height: `${pct}%` }}
        />
      </div>

      <span className="font-mono-tech text-[10px] tracking-[0.16em] opacity-85">
        {String(pct).padStart(2, '0')}%
      </span>

      <span className="font-mono-tech text-[9px] uppercase tracking-[0.28em] [writing-mode:vertical-rl] rotate-180 opacity-55 mt-1">
        Scroll ↓
      </span>
    </aside>
  );
}
