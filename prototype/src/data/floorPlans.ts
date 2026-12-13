import { RESIDENCES, type RowName } from './residences';
import type { VerificationStatus } from './projectData';

export interface UnitFloorPlanRecord {
  unitId: string;
  row: RowName;
  verificationStatus: VerificationStatus;
  groundFloorAsset: string | null;
  firstFloorAsset: string | null;
  sitePlanAsset: string | null;
}

/**
 * CAD-ready unit floor-plan registry for A-01–A-10 and B-01–B-10.
 * Assets remain null (illustrative schematic fallback) until verified CAD drawings
 * are supplied under public/floor-plans/row-a/ and public/floor-plans/row-b/.
 */
export const UNIT_FLOOR_PLANS: Record<string, UnitFloorPlanRecord> = Object.fromEntries(
  RESIDENCES.map((unit) => [
    unit.id,
    {
      unitId: unit.id,
      row: unit.row,
      verificationStatus: 'illustrative' as VerificationStatus,
      groundFloorAsset: null,
      firstFloorAsset: null,
      sitePlanAsset: null,
    },
  ])
);
