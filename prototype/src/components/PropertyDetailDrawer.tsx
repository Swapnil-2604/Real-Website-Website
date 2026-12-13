import { useEffect, useState } from 'react';
import type { Residence } from '../data/residences';
import { ArrowUpRight, Check, Scale, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface PropertyDetailDrawerProps {
  unit: Residence | null;
  isCompared: boolean;
  onClose: () => void;
  onToggleCompare: (id: string) => void;
  onRequestPricing: (unitId: string) => void;
}

export function PropertyDetailDrawer({
  unit,
  isCompared,
  onClose,
  onToggleCompare,
  onRequestPricing,
}: PropertyDetailDrawerProps) {
  const [floorTab, setFloorTab] = useState<'Ground Floor' | 'First Floor'>('Ground Floor');
  const [mediaTab, setMediaTab] = useState<'Exterior' | 'Interior' | 'Streetscape'>('Exterior');

  useEffect(() => {
    if (!unit) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [unit, onClose]);

  if (!unit) return null;

  const mediaSrc =
    mediaTab === 'Exterior'
      ? '/images/reason-geometric-facade.jpg'
      : mediaTab === 'Interior'
      ? '/images/interior-living.jpg'
      : '/images/arch-streetscape.jpg';

  return (
    <div
      data-testid="property-drawer"
      className="fixed inset-0 z-[80] flex justify-end bg-[#1B1D1A]/55 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <aside
        className="relative w-full max-w-xl h-full bg-[#F3EFE7] text-[#1B1D1A] border-l border-[#D9D3C7] overflow-y-auto flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        aria-label={`Property details for Residence ${unit.id}`}
      >
        <div>
          {/* Sticky Drawer Header */}
          <div className="sticky top-0 z-10 bg-[#F3EFE7]/95 backdrop-blur-md border-b border-[#D9D3C7] px-6 py-4 flex items-center justify-between">
            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5C5B55]">
                {unit.row} · {unit.position} Duplex
              </span>
              <div className="flex items-center gap-3 mt-0.5">
                <h3 className="font-serif-display text-3xl" data-testid="drawer-title">
                  Residence {unit.id}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech border border-[#4A5D4E]/35 bg-[#4A5D4E]/15 text-[#2F4033]">
                  {unit.status}
                </span>
              </div>
            </div>

            <button
              data-testid="drawer-close"
              onClick={onClose}
              aria-label="Close property drawer"
              className="p-2 rounded-full border border-[#D9D3C7] hover:bg-[#1B1D1A] hover:text-[#F3EFE7] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Media Switcher */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#5C5B55]">
                  Architectural Preview
                </span>
                <div className="inline-flex rounded-full border border-[#D9D3C7] p-0.5 bg-[#E8E3D9]">
                  {(['Exterior', 'Interior', 'Streetscape'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setMediaTab(tab)}
                      className={`px-3 py-1 rounded-full text-[11px] font-medium cursor-pointer transition-colors ${
                        mediaTab === tab
                          ? 'bg-[#1B1D1A] text-[#F3EFE7]'
                          : 'text-[#5C5B55]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#D9D3C7]">
                <SafeImage
                  src={mediaSrc}
                  alt={`Residence ${unit.id} ${mediaTab} concept`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Key Metrics (Explicitly Marked Sample Data) */}
            <div className="p-4 rounded-xl bg-[#E8E3D9]/70 border border-[#D9D3C7]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8C6849]">
                  Residence Specifications
                </span>
                <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-[#F3EFE7] border border-[#D9D3C7] text-[#5C5B55]">
                  SAMPLE DATA — PENDING CLIENT INPUT
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-[#F3EFE7] border border-[#D9D3C7]">
                  <span className="text-[#5C5B55] block text-[10px] font-mono-tech uppercase">
                    Built-Up Area
                  </span>
                  <span className="font-medium mt-0.5 block">{unit.sampleBuiltUpSqFt}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#F3EFE7] border border-[#D9D3C7]">
                  <span className="text-[#5C5B55] block text-[10px] font-mono-tech uppercase">
                    Plot Area
                  </span>
                  <span className="font-medium mt-0.5 block">{unit.samplePlotSqFt}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#F3EFE7] border border-[#D9D3C7]">
                  <span className="text-[#5C5B55] block text-[10px] font-mono-tech uppercase">
                    Configuration
                  </span>
                  <span className="font-medium mt-0.5 block">{unit.sampleConfiguration}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#F3EFE7] border border-[#D9D3C7]">
                  <span className="text-[#5C5B55] block text-[10px] font-mono-tech uppercase">
                    Parking &amp; Entry
                  </span>
                  <span className="font-medium mt-0.5 block">{unit.parkingLabel}</span>
                </div>
              </div>
            </div>

            {/* Floor Plan Switcher Preview */}
            <div className="border border-[#D9D3C7] rounded-xl p-4 bg-[#F3EFE7]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#5C5B55]">
                  Duplex Floor Plan
                </span>
                <div className="inline-flex rounded-full border border-[#D9D3C7] p-0.5 bg-[#E8E3D9]">
                  {(['Ground Floor', 'First Floor'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setFloorTab(lvl)}
                      className={`px-3 py-1 rounded-full text-[11px] font-medium cursor-pointer transition-colors ${
                        floorTab === lvl
                          ? 'bg-[#1B1D1A] text-[#F3EFE7]'
                          : 'text-[#5C5B55]'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="aspect-[16/9] rounded-lg bg-[#E8E3D9]/60 border border-dashed border-[#BDB5A7] flex flex-col items-center justify-center p-4 text-center">
                <span className="font-mono-tech text-xs text-[#1B1D1A] uppercase tracking-[0.16em]">
                  {unit.id} — {floorTab} Schematic
                </span>
                <p className="mt-1.5 text-xs text-[#5C5B55] max-w-xs">
                  {floorTab === 'Ground Floor'
                    ? 'Private entrance, individual parking bay, living/dining & landscaped frontage.'
                    : 'Upper-level bedrooms, glass-railed balcony & timber louver shading.'}
                </p>
                <span className="mt-2 font-mono-tech text-[10px] text-[#8C6849]">
                  [Awaiting Client CAD Floor Plan]
                </span>
              </div>
            </div>

            {/* Confirmed Architectural Highlights */}
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#5C5B55] block mb-2.5">
                Architectural Highlights
              </span>
              <ul className="grid grid-cols-1 gap-2">
                {unit.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs text-[#1B1D1A] py-1.5 border-b border-[#D9D3C7]/70"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8C6849]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Footer Actions */}
        <div className="sticky bottom-0 bg-[#F3EFE7]/95 backdrop-blur-md border-t border-[#D9D3C7] p-5 flex items-center gap-3">
          <button
            data-testid="drawer-compare-btn"
            onClick={() => onToggleCompare(unit.id)}
            className={`inline-flex items-center gap-2 px-4 py-3 rounded-full border text-xs font-medium uppercase tracking-[0.12em] cursor-pointer transition-colors ${
              isCompared
                ? 'bg-[#8C6849] border-[#8C6849] text-[#F3EFE7]'
                : 'border-[#1B1D1A] text-[#1B1D1A] hover:bg-[#E8E3D9]'
            }`}
          >
            {isCompared ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
            {isCompared ? 'In Compare' : 'Compare'}
          </button>

          <button
            data-testid="drawer-pricing-btn"
            onClick={() => onRequestPricing(unit.id)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1B1D1A] text-[#F3EFE7] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#8C6849] transition-colors cursor-pointer"
          >
            <span>Request Pricing for {unit.id}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </div>
  );
}
