import { useMemo, useState } from 'react';
import {
  RESIDENCES,
  type AvailabilityStatus,
  type PlotPosition,
  type Residence,
  type RowName,
} from '../data/residences';
import { ArrowUpRight, Check, RotateCcw, Scale } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface InteractiveMasterplanSectionProps {
  selectedUnit: Residence | null;
  compareIds: string[];
  onSelectUnit: (unit: Residence) => void;
  onToggleCompare: (id: string) => void;
  onOpenCompareModal: () => void;
}

const STATUS_COLORS: Record<
  AvailabilityStatus,
  { stroke: string; fill: string; hoverFill: string; badge: string; dot: string }
> = {
  Available: {
    stroke: '#4A5D4E',
    fill: 'rgba(74, 93, 78, 0.20)',
    hoverFill: 'rgba(74, 93, 78, 0.38)',
    badge: 'bg-[#4A5D4E]/15 text-[#2F4033] border-[#4A5D4E]/35',
    dot: 'bg-[#4A5D4E]',
  },
  Reserved: {
    stroke: '#C57B27',
    fill: 'rgba(197, 123, 39, 0.22)',
    hoverFill: 'rgba(197, 123, 39, 0.38)',
    badge: 'bg-[#C57B27]/15 text-[#8A5312] border-[#C57B27]/35',
    dot: 'bg-[#C57B27]',
  },
  Sold: {
    stroke: '#6B6A65',
    fill: 'rgba(27, 29, 26, 0.44)',
    hoverFill: 'rgba(27, 29, 26, 0.56)',
    badge: 'bg-[#6B6A65]/15 text-[#4A4945] border-[#6B6A65]/35',
    dot: 'bg-[#6B6A65]',
  },
};

export function InteractiveMasterplanSection({
  selectedUnit,
  compareIds,
  onSelectUnit,
  onToggleCompare,
  onOpenCompareModal,
}: InteractiveMasterplanSectionProps) {
  const [rowFilter, setRowFilter] = useState<'All' | RowName>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Available'>('All');
  const [positionFilter, setPositionFilter] = useState<'All' | PlotPosition>('All');
  const [hoveredUnit, setHoveredUnit] = useState<Residence | null>(null);
  const [mobileRowTab, setMobileRowTab] = useState<RowName>('Row A');

  const filteredIds = useMemo(() => {
    return new Set(
      RESIDENCES.filter((unit) => {
        if (rowFilter !== 'All' && unit.row !== rowFilter) return false;
        if (statusFilter === 'Available' && unit.status !== 'Available') return false;
        if (positionFilter !== 'All' && unit.position !== positionFilter) return false;
        return true;
      }).map((u) => u.id)
    );
  }, [rowFilter, statusFilter, positionFilter]);

  const hasActiveFilter =
    rowFilter !== 'All' || statusFilter !== 'All' || positionFilter !== 'All';

  const resetFilters = () => {
    setRowFilter('All');
    setStatusFilter('All');
    setPositionFilter('All');
  };

  const availableCount = useMemo(
    () => RESIDENCES.filter((u) => u.status === 'Available').length,
    []
  );

  const mobileUnits = useMemo(
    () => RESIDENCES.filter((u) => u.row === mobileRowTab && filteredIds.has(u.id)),
    [mobileRowTab, filteredIds]
  );

  return (
    <section
      id="masterplan"
      data-nav-theme="dark"
      className="relative bg-[#1B1D1A] text-[#F3EFE7] py-24 md:py-36 border-b border-[#F3EFE7]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:pl-20">
        {/* Editorial Lead-In */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12" data-reveal="line">
          <div className="lg:col-span-8">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8C6849] block mb-3">
              06 / Residence Discovery
            </span>
            <h2 className="font-serif-display text-5xl sm:text-6xl md:text-7xl leading-[0.92] tracking-[-0.025em] uppercase font-normal">
              Twenty Duplex{' '}
              <span className="italic normal-case text-[#E8DFD1]">Residences.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="font-mono-tech text-xs text-[#F3EFE7]">
              {filteredIds.size} of 20 Shown · {availableCount} Prototype Available
            </p>
            <p className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#F3EFE7]/55">
              Live Inventory &amp; Areas Pending Client Verification
            </p>
          </div>
        </div>

        {/* Sleek Editorial Underline Filter Bar (No Pill Clutter) */}
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-b border-[#F3EFE7]/15 py-4 mb-8">
          <div className="flex flex-wrap items-center gap-6">
            {/* Row Filter */}
            <div className="flex items-center gap-4">
              {(['All', 'Row A', 'Row B'] as const).map((r) => (
                <button
                  key={r}
                  data-testid={
                    r === 'All'
                      ? 'filter-row-all'
                      : r === 'Row A'
                      ? 'filter-row-a'
                      : 'filter-row-b'
                  }
                  onClick={() => {
                    setRowFilter(r);
                    if (r === 'Row A' || r === 'Row B') setMobileRowTab(r);
                  }}
                  className={`text-xs font-mono-tech uppercase tracking-[0.14em] pb-1 border-b-2 transition-colors cursor-pointer ${
                    rowFilter === r
                      ? 'border-[#8C6849] text-[#F3EFE7] font-medium'
                      : 'border-transparent text-[#F3EFE7]/55 hover:text-[#F3EFE7]'
                  }`}
                >
                  {r === 'All' ? 'All (20)' : r}
                </button>
              ))}
            </div>

            <span className="h-4 w-px bg-[#F3EFE7]/15 hidden sm:inline-block" />

            {/* Status Filter */}
            <button
              data-testid="filter-available"
              onClick={() =>
                setStatusFilter((prev) => (prev === 'All' ? 'Available' : 'All'))
              }
              className={`text-xs font-mono-tech uppercase tracking-[0.14em] pb-1 border-b-2 transition-colors cursor-pointer ${
                statusFilter === 'Available'
                  ? 'border-[#8C6849] text-[#E8DFD1] font-medium'
                  : 'border-transparent text-[#F3EFE7]/55 hover:text-[#F3EFE7]'
              }`}
            >
              Available Only
            </button>

            <span className="h-4 w-px bg-[#F3EFE7]/15 hidden sm:inline-block" />

            {/* Corner / Mid Filter */}
            <div className="flex items-center gap-4">
              {(['All', 'Corner', 'Mid-Row'] as const).map((pos) => (
                <button
                  key={pos}
                  data-testid={`filter-pos-${pos.toLowerCase()}`}
                  onClick={() => setPositionFilter(pos)}
                  className={`text-xs font-mono-tech uppercase tracking-[0.14em] pb-1 border-b-2 transition-colors cursor-pointer ${
                    positionFilter === pos
                      ? 'border-[#8C6849] text-[#E8DFD1] font-medium'
                      : 'border-transparent text-[#F3EFE7]/55 hover:text-[#F3EFE7]'
                  }`}
                >
                  {pos === 'All' ? 'All Plots' : pos}
                </button>
              ))}
            </div>

            {hasActiveFilter && (
              <button
                data-testid="filter-reset"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#8C6849] hover:text-[#F3EFE7] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>

          {/* Minimal Legend */}
          <div className="flex items-center gap-5 text-[11px] font-mono-tech text-[#F3EFE7]/65">
            {(['Available', 'Reserved', 'Sold'] as const).map((st) => (
              <span key={st} className="inline-flex items-center gap-1.5">
                <span className={`w-2 h-2 ${STATUS_COLORS[st].dot}`} />
                {st}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Top-View Site Map + 1:1 SVG Overlay */}
        <div className="relative overflow-hidden bg-[#1B1D1A]">
          <div className="relative w-full overflow-x-auto no-scrollbar">
            <div className="relative min-w-[780px] w-full aspect-[16/9]">
              <SafeImage
                src="/images/masterplan-topview.jpg"
                alt="Top-view masterplan of 20 duplex row houses in Row A and Row B"
                className="w-full h-full object-cover select-none"
                draggable={false}
              />

              <svg
                viewBox="0 0 1600 900"
                className="absolute inset-0 w-full h-full"
                role="img"
                aria-label="Interactive 20-house site masterplan"
              >
                <defs>
                  <pattern
                    id="soldHatch"
                    width="10"
                    height="10"
                    patternTransform="rotate(45 0 0)"
                    patternUnits="userSpaceOnUse"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="10"
                      stroke="rgba(243, 239, 231, 0.25)"
                      strokeWidth="2"
                    />
                  </pattern>
                </defs>

                <rect x="570" y="126" width="460" height="28" rx="2" fill="rgba(27,29,26,0.72)" />
                <text
                  x="800"
                  y="145"
                  textAnchor="middle"
                  fill="#F3EFE7"
                  fontSize="13"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="3"
                >
                  ROW A — RESIDENCES A-01 TO A-10
                </text>

                <rect x="500" y="438" width="600" height="26" rx="2" fill="rgba(27,29,26,0.62)" />
                <text
                  x="800"
                  y="456"
                  textAnchor="middle"
                  fill="#F3EFE7"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="4"
                >
                  INTERNAL ACCESS ROAD · INDIVIDUAL PRIVATE PARKING
                </text>

                <rect x="570" y="748" width="460" height="28" rx="2" fill="rgba(27,29,26,0.72)" />
                <text
                  x="800"
                  y="767"
                  textAnchor="middle"
                  fill="#F3EFE7"
                  fontSize="13"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="3"
                >
                  ROW B — RESIDENCES B-01 TO B-10
                </text>

                {RESIDENCES.map((unit) => {
                  const isMatch = filteredIds.has(unit.id);
                  const isSelected = selectedUnit?.id === unit.id;
                  const isHovered = hoveredUnit?.id === unit.id;
                  const isCompared = compareIds.includes(unit.id);
                  const palette = STATUS_COLORS[unit.status];
                  const { x, y, width, height } = unit.svgBox;

                  return (
                    <g
                      key={unit.id}
                      data-testid={`unit-${unit.id}`}
                      role="button"
                      tabIndex={0}
                      aria-label={`Residence ${unit.id}, ${unit.row}, ${unit.position}, ${unit.status}`}
                      onMouseEnter={() => setHoveredUnit(unit)}
                      onMouseLeave={() => setHoveredUnit(null)}
                      onClick={() => onSelectUnit(unit)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectUnit(unit);
                        }
                      }}
                      className="cursor-pointer transition-opacity duration-200 focus:outline-none"
                      style={{ opacity: isMatch ? 1 : 0.18 }}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        rx="4"
                        fill={
                          isSelected || isHovered ? palette.hoverFill : palette.fill
                        }
                        stroke={
                          isSelected || isHovered ? '#F3EFE7' : palette.stroke
                        }
                        strokeWidth={isSelected ? 3.5 : isHovered ? 2.5 : 1.75}
                        className="transition-all duration-200"
                      />

                      {unit.status === 'Sold' && (
                        <rect
                          x={x}
                          y={y}
                          width={width}
                          height={height}
                          rx="4"
                          fill="url(#soldHatch)"
                          pointerEvents="none"
                        />
                      )}

                      {isSelected && (
                        <g stroke="#F3EFE7" strokeWidth="2.5" pointerEvents="none">
                          <path d={`M${x - 6} ${y + 10} V${y - 6} H${x + 10}`} fill="none" />
                          <path
                            d={`M${x + width - 10} ${y - 6} H${x + width + 6} V${y + 10}`}
                            fill="none"
                          />
                          <path
                            d={`M${x - 6} ${y + height - 10} V${y + height + 6} H${x + 10}`}
                            fill="none"
                          />
                          <path
                            d={`M${x + width - 10} ${y + height + 6} H${x + width + 6} V${
                              y + height - 10
                            }`}
                            fill="none"
                          />
                        </g>
                      )}

                      <rect
                        x={x + 14}
                        y={y + height / 2 - 15}
                        width={width - 28}
                        height="30"
                        rx="2"
                        fill={isSelected ? '#1B1D1A' : 'rgba(243, 239, 231, 0.94)'}
                        stroke={isSelected ? '#F3EFE7' : palette.stroke}
                        strokeWidth="1.2"
                      />
                      <text
                        x={x + width / 2}
                        y={y + height / 2 + 5}
                        textAnchor="middle"
                        fill={isSelected ? '#F3EFE7' : '#1B1D1A'}
                        fontSize="13"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {unit.id}
                      </text>

                      {isCompared && (
                        <circle
                          cx={x + width - 12}
                          cy={y + 12}
                          r="7"
                          fill="#8C6849"
                          stroke="#F3EFE7"
                          strokeWidth="1.5"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Desktop Hover Preview Strip */}
          {hoveredUnit && (
            <div className="hidden lg:flex absolute bottom-5 left-5 z-20 items-center gap-6 px-5 py-3.5 bg-[#F3EFE7]/95 backdrop-blur-md border border-[#D9D3C7] pointer-events-none">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-serif-display text-2xl">
                    House {hoveredUnit.id}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#8C6849]">
                    {hoveredUnit.status} · {hoveredUnit.position}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#5C5B55]">
                  {hoveredUnit.sampleBuiltUpSqFt} · {hoveredUnit.parkingLabel}
                </p>
              </div>
              <span className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#1B1D1A]">
                Inspect →
              </span>
            </div>
          )}
        </div>

        {/* Independent Mobile Selector Strip */}
        <div className="lg:hidden mt-6">
          <div className="flex items-center justify-between border-b border-[#F3EFE7]/15 pb-2 mb-4">
            <div className="flex gap-5">
              {(['Row A', 'Row B'] as const).map((r) => (
                <button
                  key={r}
                  data-testid={`mobile-tab-${r === 'Row A' ? 'a' : 'b'}`}
                  onClick={() => setMobileRowTab(r)}
                  className={`text-xs font-mono-tech uppercase tracking-[0.16em] pb-1 border-b-2 cursor-pointer ${
                    mobileRowTab === r
                      ? 'border-[#8C6849] text-[#F3EFE7] font-medium'
                      : 'border-transparent text-[#F3EFE7]/55'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-mono-tech text-[#F3EFE7]/55">
              Swipe →
            </span>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar snap-x snap-mandatory">
            {mobileUnits.map((unit) => {
              const isSelected = selectedUnit?.id === unit.id;
              const isCompared = compareIds.includes(unit.id);
              return (
                <div
                  key={unit.id}
                  data-testid={`mobile-card-${unit.id}`}
                  className={`snap-start shrink-0 w-56 p-4 border transition-all ${
                    isSelected
                      ? 'bg-[#262824] text-[#F3EFE7] border-[#8C6849]'
                      : 'bg-[#262824]/60 text-[#F3EFE7] border-[#F3EFE7]/15'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif-display text-2xl">{unit.id}</span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8C6849]">
                      {unit.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs opacity-75">
                    {unit.position} · {unit.sampleConfiguration}
                  </p>
                  <p className="mt-1 text-[11px] font-mono-tech opacity-65">
                    {unit.sampleBuiltUpSqFt}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      onClick={() => onSelectUnit(unit)}
                      className={`flex-1 py-2 text-[11px] font-mono-tech uppercase tracking-[0.14em] cursor-pointer ${
                        isSelected
                          ? 'bg-[#8C6849] text-[#F3EFE7]'
                          : 'bg-[#F3EFE7] text-[#1B1D1A]'
                      }`}
                    >
                      Inspect
                    </button>
                    <button
                      onClick={() => onToggleCompare(unit.id)}
                      aria-label={`Compare ${unit.id}`}
                      className={`p-2 border cursor-pointer ${
                        isCompared
                          ? 'bg-[#8C6849] border-[#8C6849] text-[#F3EFE7]'
                          : 'border-[#F3EFE7]/25'
                      }`}
                    >
                      {isCompared ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Scale className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Instruction + Comparison Trigger */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-mono-tech text-[#F3EFE7]/60">
            Select any plot (A-01–B-10) to open its residence dossier &amp; pricing request.
          </p>

          {compareIds.length > 0 && (
            <button
              data-testid="compare-open"
              onClick={onOpenCompareModal}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#F3EFE7] text-[#1B1D1A] text-xs font-mono-tech uppercase tracking-[0.16em] hover:bg-[#8C6849] hover:text-[#F3EFE7] transition-colors cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Compare ({compareIds.length}/3)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
