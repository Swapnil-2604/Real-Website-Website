export type AvailabilityStatus = 'Available' | 'Reserved' | 'Sold';
export type RowName = 'Row A' | 'Row B';
export type PlotPosition = 'Corner' | 'Mid-Row';

export interface Residence {
  id: string;
  row: RowName;
  indexInRow: number;
  position: PlotPosition;
  status: AvailabilityStatus;
  /** Sample placeholder metrics — clearly labeled in UI as pending client confirmation */
  sampleBuiltUpSqFt: string;
  samplePlotSqFt: string;
  sampleConfiguration: string;
  sampleFacing: string;
  parkingLabel: string;
  highlights: string[];
  /** SVG bounding box inside 1600x900 viewBox aligned to masterplan-topview.jpg */
  svgBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

// Compute 10 evenly aligned houses in Row A (top) and 10 in Row B (bottom)
// matching public/images/masterplan-topview.jpg (1600x900)
const ROW_A_STATUSES: AvailabilityStatus[] = [
  'Available',
  'Available',
  'Reserved',
  'Available',
  'Sold',
  'Available',
  'Available',
  'Reserved',
  'Available',
  'Available',
];

const ROW_B_STATUSES: AvailabilityStatus[] = [
  'Sold',
  'Available',
  'Available',
  'Available',
  'Reserved',
  'Available',
  'Sold',
  'Available',
  'Available',
  'Available',
];

function createRow(row: RowName, statuses: AvailabilityStatus[], y: number): Residence[] {
  const startX = 166;
  const stepX = 131.5;
  const boxW = 114;
  const boxH = 178;

  return statuses.map((status, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const prefix = row === 'Row A' ? 'A' : 'B';
    const id = `${prefix}-${num}`;
    const isCorner = idx === 0 || idx === 9;

    return {
      id,
      row,
      indexInRow: idx + 1,
      position: isCorner ? 'Corner' : 'Mid-Row',
      status,
      sampleBuiltUpSqFt: isCorner ? 'Sample: ~2,650 sq.ft.' : 'Sample: ~2,350 sq.ft.',
      samplePlotSqFt: isCorner ? 'Sample: ~2,100 sq.ft.' : 'Sample: ~1,750 sq.ft.',
      sampleConfiguration: 'Sample: 4 BHK Duplex',
      sampleFacing: row === 'Row A' ? 'Sample: South-Facing Entry' : 'Sample: North-Facing Entry',
      parkingLabel: 'Individual Private Parking',
      highlights: [
        'Contemporary Geometric Facade',
        'Stone Finish & Wooden Accents',
        'Glass Balcony Railing',
        'Private Entrance & Landscaped Frontage',
        ...(isCorner ? ['Corner Plot Side-Garden Advantage'] : []),
      ],
      svgBox: {
        x: Math.round(startX + idx * stepX),
        y,
        width: boxW,
        height: boxH,
      },
    };
  });
}

export const RESIDENCES: Residence[] = [
  ...createRow('Row A', ROW_A_STATUSES, 198),
  ...createRow('Row B', ROW_B_STATUSES, 535),
];

export interface FloorPlanRoom {
  id: string;
  name: string;
  level: 'Ground Floor' | 'First Floor';
  sampleDimensions: string;
  description: string;
  hotspot: { x: number; y: number }; // % inside SVG blueprint
}

export const SAMPLE_FLOOR_PLAN_ROOMS: FloorPlanRoom[] = [
  {
    id: 'gf-parking',
    name: 'Private Parking & Arrival',
    level: 'Ground Floor',
    sampleDimensions: 'Sample: Pending CAD',
    description: 'Dedicated individual parking bay directly integrated with the private house entrance.',
    hotspot: { x: 24, y: 74 },
  },
  {
    id: 'gf-living',
    name: 'Living & Courtyard Lounge',
    level: 'Ground Floor',
    sampleDimensions: 'Sample: Pending CAD',
    description: 'Expansive ground-level living area opening toward the landscaped garden frontage.',
    hotspot: { x: 54, y: 52 },
  },
  {
    id: 'gf-kitchen',
    name: 'Kitchen & Dining',
    level: 'Ground Floor',
    sampleDimensions: 'Sample: Pending CAD',
    description: 'Modern kitchen and dining zone positioned for natural cross-ventilation.',
    hotspot: { x: 74, y: 34 },
  },
  {
    id: 'gf-garden',
    name: 'Landscaped Sit-Out',
    level: 'Ground Floor',
    sampleDimensions: 'Sample: Pending CAD',
    description: 'Private outdoor landscaped pocket framing the stone and timber facade.',
    hotspot: { x: 52, y: 20 },
  },
  {
    id: 'ff-master',
    name: 'Master Suite',
    level: 'First Floor',
    sampleDimensions: 'Sample: Pending CAD',
    description: 'Upper-level primary bedroom suite with direct access to the glass-railed balcony.',
    hotspot: { x: 38, y: 42 },
  },
  {
    id: 'ff-balcony',
    name: 'Glass-Railed Balcony',
    level: 'First Floor',
    sampleDimensions: 'Sample: Pending CAD',
    description: 'Frameless glass balcony railing overlooking the internal landscaped avenue.',
    hotspot: { x: 36, y: 74 },
  },
  {
    id: 'ff-bedroom2',
    name: 'Upper Bedrooms & Study',
    level: 'First Floor',
    sampleDimensions: 'Sample: Pending CAD',
    description: 'Private family bedrooms buffered by timber louver shading for thermal comfort.',
    hotspot: { x: 72, y: 46 },
  },
];
