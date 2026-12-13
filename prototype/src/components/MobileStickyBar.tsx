import { useEffect, useState } from 'react';
import { Calendar, Layers } from 'lucide-react';

interface MobileStickyBarProps {
  onNavigate: (id: string) => void;
}

export function MobileStickyBar({ onNavigate }: MobileStickyBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40 flex items-center gap-2 p-1.5 rounded-full bg-[#1B1D1A]/92 backdrop-blur-md border border-[#F3EFE7]/15 shadow-xl">
      <button
        onClick={() => onNavigate('masterplan')}
        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full text-[#F3EFE7] text-xs font-medium cursor-pointer"
      >
        <Layers className="w-3.5 h-3.5 text-[#8C6849]" />
        Masterplan
      </button>
      <button
        onClick={() => onNavigate('enquiry')}
        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#8C6849] text-[#F3EFE7] text-xs font-medium cursor-pointer"
      >
        <Calendar className="w-3.5 h-3.5" />
        Book Visit
      </button>
    </div>
  );
}
