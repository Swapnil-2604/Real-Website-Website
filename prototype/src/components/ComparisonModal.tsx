import { useRef } from 'react';
import type { Residence } from '../data/residences';
import { Trash2, X } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface ComparisonModalProps {
  open: boolean;
  units: Residence[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onRequestPricing: (id: string) => void;
}

export function ComparisonModal({
  open,
  units,
  onClose,
  onRemove,
  onRequestPricing,
}: ComparisonModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  useFocusTrap(open && units.length > 0, modalRef, onClose);

  if (!open || units.length === 0) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Compare selected duplexes"
      className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-[#1B1D1A]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-4xl bg-[#F3EFE7] text-[#1B1D1A] rounded-2xl border border-[#D9D3C7] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#D9D3C7] flex items-center justify-between">
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8C6849]">
              Side-by-Side Comparison
            </span>
            <h3 className="font-serif-display text-2xl md:text-3xl">
              Compare Selected Duplexes ({units.length}/3)
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close comparison"
            className="p-2 rounded-full border border-[#D9D3C7] hover:bg-[#1B1D1A] hover:text-[#F3EFE7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-[#D9D3C7]">
                <th className="py-3 pr-4 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#5C5B55] w-40">
                  Attribute
                </th>
                {units.map((u) => (
                  <th key={u.id} className="py-3 px-4">
                    <div className="flex items-center justify-between">
                      <span className="font-serif-display text-2xl">House {u.id}</span>
                      <button
                        onClick={() => onRemove(u.id)}
                        aria-label={`Remove ${u.id}`}
                        className="p-1.5 rounded-full text-[#5C5B55] hover:text-[#1B1D1A] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-[#D9D3C7]">
              <tr>
                <td className="py-3 pr-4 font-mono-tech text-[#5C5B55]">Row &amp; Position</td>
                {units.map((u) => (
                  <td key={u.id} className="py-3 px-4 font-medium">
                    {u.row} · {u.position}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono-tech text-[#5C5B55]">Availability (Sample)</td>
                {units.map((u) => (
                  <td key={u.id} className="py-3 px-4 font-mono-tech">
                    {u.status}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono-tech text-[#5C5B55]">Built-Up (Sample)</td>
                {units.map((u) => (
                  <td key={u.id} className="py-3 px-4">
                    {u.sampleBuiltUpSqFt}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono-tech text-[#5C5B55]">Plot Area (Sample)</td>
                {units.map((u) => (
                  <td key={u.id} className="py-3 px-4">
                    {u.samplePlotSqFt}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono-tech text-[#5C5B55]">Parking</td>
                {units.map((u) => (
                  <td key={u.id} className="py-3 px-4">
                    {u.parkingLabel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono-tech text-[#5C5B55]">Action</td>
                {units.map((u) => (
                  <td key={u.id} className="py-3 px-4">
                    <button
                      onClick={() => onRequestPricing(u.id)}
                      className="px-4 py-2 rounded-full bg-[#1B1D1A] text-[#F3EFE7] text-[11px] font-medium uppercase tracking-[0.12em] hover:bg-[#8C6849] transition-colors cursor-pointer"
                    >
                      Enquire {u.id}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
