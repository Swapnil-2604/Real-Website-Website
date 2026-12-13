# PHASE 5 — ASSET INTEGRATION REPORT
## Monolith & Courtyard

---

## 1. Centralized Asset Architecture

Created `prototype/src/data/assetManifest.ts` (`ASSET_MANIFEST`) registering all **20** architectural image assets in `prototype/public/images/` with:
- Original filename, `src`, category (`hero`, `architecture`, `residences`, `interiors`, `amenities`, `surroundings`, `gallery`, `masterplan`)
- Intended section mapping
- Natural pixel dimensions & aspect ratio
- Source format (`jpg`) & optimized formats (`avif`, `webp`, `640.avif`, `640.webp`)
- Explicit approval status (`conceptual-prototype`) and `isActualProjectAsset: false`

## 2. Client Asset Readiness

- **Original JPEGs Preserved:** All 20 `.jpg` source files remain untouched in `prototype/public/images/`.
- **Optimized Variants:** All 80 `.webp` / `.avif` / `-640.webp` / `-640.avif` variants are served automatically via `<SafeImage>` `<picture>` elements (`23/23` rendered `<img>` elements verified serving AVIF/WebP).
- **Floor Plan CAD Readiness:** `FloorPlanExplorerSection.tsx` now includes `PROJECT_DATA.floorPlans` disclosure and an accessible `Inspect Plan` zoom modal (`role="dialog" aria-modal="true"`) ready to display unit-specific CAD drawings for `A-01`–`A-10` and `B-01`–`B-10` once supplied.

## 3. Missing Client Assets (Pending Supply)

1. Client-approved exterior photography / final renders (entrance, front/rear facades, streetscape, aerial, courtyard, day & evening).
2. Client-approved interior photography / final renders (living, dining, kitchen, staircase, bedrooms, bathrooms, balcony/terrace).
3. Client-approved landscape & community photography.
4. Verified CAD-derived floor plans for Row A (`A-01`–`A-10`), Row B (`B-01`–`B-10`), and verified Site Plan.
5. Official brand logomark/favicon and social sharing (`og:image`) asset.
