# PHASE 7.6 — REAL FLOOR PLAN & MASTERPLAN PREPARATION
## Monolith & Courtyard

- **Unit Floor Plan Registry (`prototype/src/data/floorPlans.ts`):** Maps all 20 units (`A-01`–`A-10`, `B-01`–`B-10`) to `groundFloorAsset`, `firstFloorAsset`, `sitePlanAsset`, and `verificationStatus: 'illustrative'`.
- **Target Asset Directories:** `public/floor-plans/row-a/` and `public/floor-plans/row-b/` (to be populated upon CAD supply).
- **Interactive Inspection:** `FloorPlanExplorerSection.tsx` supports Ground/First Floor switching, room hotspots, and the `Inspect Plan` (`floor-zoom-modal`) full-screen inspection dialog.
- **Masterplan:** `InteractiveMasterplanSection.tsx` preserves exact `1600×900` SVG plot coordinates aligned to `masterplan-topview.jpg`; geometry will only be updated against verified CAD site plans.
