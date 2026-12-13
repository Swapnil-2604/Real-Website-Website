export type VerificationStatus = 'verified' | 'pending' | 'illustrative' | 'unavailable';

export interface VerifiedField<T> {
  value: T;
  status: VerificationStatus;
  note?: string;
}

export const PROJECT_DATA = {
  identity: {
    name: { value: 'Monolith & Courtyard', status: 'verified' as VerificationStatus },
    totalResidences: { value: 20, status: 'verified' as VerificationStatus },
    rows: {
      rowA: { value: 'Row A (A-01 to A-10)', status: 'verified' as VerificationStatus },
      rowB: { value: 'Row B (B-01 to B-10)', status: 'verified' as VerificationStatus },
    },
    typology: { value: 'Contemporary Duplex Row Houses', status: 'verified' as VerificationStatus },
    communityType: { value: 'Gated Residential Community', status: 'verified' as VerificationStatus },
  },
  inventory: {
    liveStatusAvailable: false,
    status: 'pending' as VerificationStatus,
    disclosure: 'Sample availability indicators shown for prototype interaction only; live inventory pending client confirmation.',
  },
  pricing: {
    status: 'pending' as VerificationStatus,
    displayLabel: 'Pricing on Request (Pending Client Tariff)',
  },
  areasAndDimensions: {
    status: 'pending' as VerificationStatus,
    displayLabel: 'Pending Client CAD Verification',
  },
  floorPlans: {
    status: 'illustrative' as VerificationStatus,
    disclosure: 'Illustrative schematic prototype. Unit-specific CAD drawings for A-01–B-10 will replace this layout upon client supply.',
  },
  location: {
    address: { value: '[Project Location]', status: 'pending' as VerificationStatus },
    coordinates: { value: null as { lat: number; lng: number } | null, status: 'pending' as VerificationStatus },
    landmarks: [
      { label: '[Highway Corridor]', status: 'pending' as VerificationStatus, distance: 'Pending' },
      { label: '[Transit Access]', status: 'pending' as VerificationStatus, distance: 'Pending' },
      { label: '[Schools]', status: 'pending' as VerificationStatus, distance: 'Pending' },
      { label: '[Healthcare]', status: 'pending' as VerificationStatus, distance: 'Pending' },
      { label: '[Retail & Lifestyle]', status: 'pending' as VerificationStatus, distance: 'Pending' },
    ],
  },
  legal: {
    reraRegistration: { value: 'Pending Client Verification', status: 'pending' as VerificationStatus },
    possessionTimeline: { value: 'Pending Client Verification', status: 'pending' as VerificationStatus },
  },
  contact: {
    salesEmail: { value: null as string | null, status: 'unavailable' as VerificationStatus },
    whatsappNumber: { value: null as string | null, status: 'unavailable' as VerificationStatus },
    appointmentNote: { value: 'By Appointment Only', status: 'verified' as VerificationStatus },
  },
} as const;
