import { useEffect, useState } from 'react';

export function ScrollProgressRuler() {
  const [pct, setPct] = useState(0);
  const [isLightBg, setIsLightBg] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setPct(Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))));

      const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      let activeTheme = 'dark';
      const midY = window.innerHeight * 0.5;
      sections.forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= midY && r.bottom >= midY) {
          activeTheme = sec.dataset.navTheme || 'dark';
        }
      });
      setIsLightBg(activeTheme === 'light');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-hidden="true"
      className={`hidden xl:flex fixed left-7 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-4 pointer-events-none transition-colors duration-500 ${
        isLightBg ? 'text-[#1B1D1A]' : 'text-[#F3EFE7]'
      }`}
    >
      <div className="w-px h-16 bg-current/25 relative overflow-hidden">
        <div
          className="w-full bg-current transition-all duration-100"
          style={{ height: `${pct}%` }}
        />
      </div>
      <span className="font-mono-tech text-[10px] tracking-[0.16em] opacity-80">
        {String(pct).padStart(2, '0')}
      </span>
      <div className="w-px h-14 bg-current/20" />
      <span className="font-mono-tech text-[9px] uppercase tracking-[0.28em] [writing-mode:vertical-rl] rotate-180 opacity-60">
        Scroll ↓
      </span>
    </aside>
  );
}
