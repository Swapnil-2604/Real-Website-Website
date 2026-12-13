import { useCallback, useMemo, useRef, useState } from 'react';
import { ZoomIn, X } from 'lucide-react';
import { SAMPLE_FLOOR_PLAN_ROOMS } from '../data/residences';
import { PROJECT_DATA } from '../data/projectData';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { SafeImage } from './SafeImage';

export function FloorPlanExplorerSection() {
  const [level, setLevel] = useState<'Ground Floor' | 'First Floor'>('Ground Floor');
  const [zoomOpen, setZoomOpen] = useState(false);
  const zoomModalRef = useRef<HTMLDivElement>(null);
  const closeZoom = useCallback(() => setZoomOpen(false), []);

  useFocusTrap(zoomOpen, zoomModalRef, closeZoom);

  const rooms = useMemo(
    () => SAMPLE_FLOOR_PLAN_ROOMS.filter((r) => r.level === level),
    [level]
  );

  const [selectedRoomId, setSelectedRoomId] = useState<string>(rooms[0].id);

  const activeRoom = useMemo(
    () => rooms.find((r) => r.id === selectedRoomId) ?? rooms[0],
    [rooms, selectedRoomId]
  );

  const handleLevelChange = (nextLevel: 'Ground Floor' | 'First Floor') => {
    setLevel(nextLevel);
    const first = SAMPLE_FLOOR_PLAN_ROOMS.find((r) => r.level === nextLevel);
    if (first) setSelectedRoomId(first.id);
  };

  return (
    <section
      id="floor-plans"
      data-nav-theme="dark"
      className="relative bg-[#1B1D1A] text-[#F3EFE7] py-24 md:py-32 border-b border-[#F3EFE7]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:pl-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#F3EFE7]/15 pb-6 mb-12" data-reveal="line">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8C6849] block mb-2">
              07 / Living Spaces
            </span>
            <h2 className="font-serif-display text-4xl md:text-6xl tracking-tight font-normal">
              Two Levels of{' '}
              <span className="italic text-[#E8DFD1]">Light &amp; Flow.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#F3EFE7]/55">
              {PROJECT_DATA.floorPlans.status === 'illustrative'
                ? 'Illustrative Prototype · Pending Client CAD'
                : 'Verified CAD Plan'}
            </span>
            <button
              type="button"
              data-testid="floor-zoom-open"
              onClick={() => setZoomOpen(true)}
              aria-label={`Inspect ${level} schematic plan`}
              className="inline-flex items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#8C6849] hover:text-[#F3EFE7] transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Inspect Plan</span>
            </button>
            <div className="flex gap-5">
              {(['Ground Floor', 'First Floor'] as const).map((lvl) => (
                <button
                  key={lvl}
                  data-testid={lvl === 'Ground Floor' ? 'floor-tab-ground' : 'floor-tab-first'}
                  onClick={() => handleLevelChange(lvl)}
                  className={`text-xs font-mono-tech uppercase tracking-[0.16em] pb-1 border-b-2 cursor-pointer transition-colors ${
                    level === lvl
                      ? 'border-[#8C6849] text-[#F3EFE7] font-medium'
                      : 'border-transparent text-[#F3EFE7]/55 hover:text-[#F3EFE7]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Unboxed Architectural Blueprint Schematic */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] bg-[#F3EFE7] border-t border-b border-[#D9D3C7] overflow-hidden">
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full"
                aria-label={`${level} schematic blueprint`}
              >
                <defs>
                  <pattern id="bpGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="#D9D3C7"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="500" fill="url(#bpGrid)" />

                <rect
                  x="90"
                  y="40"
                  width="620"
                  height="420"
                  fill="none"
                  stroke="#BDB5A7"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />

                <rect
                  x="110"
                  y="60"
                  width="580"
                  height="380"
                  fill="#F3EFE7"
                  stroke="#1B1D1A"
                  strokeWidth="2.5"
                />

                {level === 'Ground Floor' ? (
                  <>
                    <rect
                      x="110"
                      y="60"
                      width="580"
                      height="90"
                      fill="#4A5D4E"
                      fillOpacity="0.14"
                      stroke="#4A5D4E"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <rect
                      x="110"
                      y="150"
                      width="370"
                      height="170"
                      fill="none"
                      stroke="#1B1D1A"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="480"
                      y="150"
                      width="210"
                      height="170"
                      fill="none"
                      stroke="#1B1D1A"
                      strokeWidth="1.5"
                    />
                    <g stroke="#8C6849" strokeWidth="1" opacity="0.7">
                      <rect x="410" y="320" width="70" height="120" fill="#E8E3D9" />
                      <line x1="410" y1="340" x2="480" y2="340" />
                      <line x1="410" y1="360" x2="480" y2="360" />
                      <line x1="410" y1="380" x2="480" y2="380" />
                      <line x1="410" y1="400" x2="480" y2="400" />
                      <line x1="410" y1="420" x2="480" y2="420" />
                    </g>
                    <rect
                      x="110"
                      y="320"
                      width="300"
                      height="120"
                      fill="#8C6849"
                      fillOpacity="0.1"
                      stroke="#1B1D1A"
                      strokeWidth="1.5"
                    />
                    <text
                      x="260"
                      y="424"
                      textAnchor="middle"
                      fill="#5C5B55"
                      fontSize="11"
                      fontFamily="IBM Plex Mono"
                    >
                      PRIVATE PARKING &amp; ENTRY
                    </text>
                  </>
                ) : (
                  <>
                    <rect
                      x="110"
                      y="60"
                      width="340"
                      height="240"
                      fill="none"
                      stroke="#1B1D1A"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="450"
                      y="60"
                      width="240"
                      height="240"
                      fill="none"
                      stroke="#1B1D1A"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="450"
                      y="300"
                      width="90"
                      height="140"
                      fill="#E8E3D9"
                      stroke="#1B1D1A"
                      strokeWidth="1"
                    />
                    <rect
                      x="110"
                      y="300"
                      width="340"
                      height="140"
                      fill="#8C6849"
                      fillOpacity="0.12"
                      stroke="#8C6849"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />
                    <text
                      x="280"
                      y="375"
                      textAnchor="middle"
                      fill="#8C6849"
                      fontSize="12"
                      fontFamily="IBM Plex Mono"
                    >
                      GLASS-RAILED BALCONY
                    </text>
                  </>
                )}

                <g transform="translate(748, 54)" stroke="#5C5B55" fill="none">
                  <circle cx="0" cy="0" r="16" strokeWidth="1" />
                  <path d="M0 -11 L4 4 L0 0 L-4 4 Z" fill="#8C6849" stroke="none" />
                </g>
              </svg>

              {rooms.map((room, i) => {
                const isSelected = room.id === activeRoom.id;
                return (
                  <button
                    key={room.id}
                    data-testid={`floor-hotspot-${room.id}`}
                    onClick={() => setSelectedRoomId(room.id)}
                    style={{ left: `${room.hotspot.x}%`, top: `${room.hotspot.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1.5 text-[11px] font-mono-tech transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-[#1B1D1A] text-[#F3EFE7] border-[#1B1D1A] z-10'
                        : 'bg-[#F3EFE7]/95 text-[#1B1D1A] border-[#8C6849] hover:bg-[#8C6849] hover:text-[#F3EFE7]'
                    }`}
                  >
                    <span>0{i + 1}</span>
                    <span className="hidden sm:inline">{room.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Borderless Interior Frame + Minimal Zone Selector */}
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[16/10] overflow-hidden">
              <SafeImage
                src={
                  activeRoom.id === 'ff-balcony'
                    ? '/images/residences-balcony-terrace.jpg'
                    : activeRoom.id === 'gf-parking'
                    ? '/images/reason-private-entry.jpg'
                    : activeRoom.id === 'gf-garden'
                    ? '/images/amenity-garden.jpg'
                    : '/images/interior-living.jpg'
                }
                alt={activeRoom.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.18em]">
                <span className="text-[#8C6849]">{activeRoom.level}</span>
                <span className="text-[#F3EFE7]/55">{activeRoom.sampleDimensions}</span>
              </div>
              <h3 className="mt-2 font-serif-display text-3xl md:text-4xl" data-testid="active-room-name">
                {activeRoom.name}
              </h3>
              <p className="mt-2 text-sm text-[#F3EFE7]/70 leading-relaxed">
                {activeRoom.description}
              </p>
            </div>

            <div className="border-t border-[#F3EFE7]/15 divide-y divide-[#F3EFE7]/15">
              {rooms.map((room, idx) => (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoomId(room.id)}
                  className={`w-full py-3 flex items-center justify-between text-left cursor-pointer transition-colors ${
                    room.id === activeRoom.id ? 'text-[#F3EFE7] font-medium' : 'text-[#F3EFE7]/55 hover:text-[#F3EFE7]'
                  }`}
                >
                  <span className="text-xs">{room.name}</span>
                  <span className="font-mono-tech text-[10px]">0{idx + 1}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${level} detailed plan inspection`}
          data-testid="floor-zoom-modal"
          className="fixed inset-0 z-[90] bg-[#1B1D1A]/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          onClick={() => setZoomOpen(false)}
        >
          <div
            ref={zoomModalRef}
            className="w-full max-w-5xl bg-[#F3EFE7] text-[#1B1D1A] border border-[#D9D3C7] p-6 md:p-8 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#D9D3C7] pb-4">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8C6849] block">
                  {level} · {PROJECT_DATA.floorPlans.status}
                </span>
                <h3 className="font-serif-display text-2xl md:text-3xl">
                  Detailed Plan Inspection (Row A &amp; Row B)
                </h3>
              </div>
              <button
                type="button"
                data-testid="floor-zoom-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close plan inspection"
                className="p-2 border border-[#D9D3C7] hover:bg-[#1B1D1A] hover:text-[#F3EFE7] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#5C5B55]">{PROJECT_DATA.floorPlans.disclosure}</p>
            <div className="aspect-[16/10] bg-[#E8E3D9] border border-[#D9D3C7] flex items-center justify-center p-4">
              <div className="text-center space-y-2">
                <p className="font-serif-display text-2xl">{level} — {activeRoom.name}</p>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#8C6849]">
                  {activeRoom.sampleDimensions}
                </p>
                <p className="text-xs text-[#5C5B55] max-w-md mx-auto">{activeRoom.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
