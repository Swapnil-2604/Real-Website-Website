# PHASE 7.1 — CLIENT ASSET REGISTER
## Monolith & Courtyard

All **20** current assets in `prototype/public/images/` are registered in `prototype/src/data/assetManifest.ts`. No replacement AI images were generated in Phase 7.

| Category | Current Assets | Dimensions | Intended Section(s) | Classification | Integration Status |
|---|---|---|---|---|---|
| **Hero (Day/Evening)** | `hero-day.jpg`, `hero-evening.jpg` | `1344×756` | `HeroSection`, `Preloader` | Conceptual prototype asset | Integrated (AVIF/WebP/JPG) — **Pending client replace** |
| **Interiors** | `interior-living.jpg`, `story-courtyard-portrait.jpg`, `residences-balcony-terrace.jpg` | `1152×864`, `864×1152` | `ProjectIntroSection`, `GallerySection`, `FloorPlanExplorerSection` | Conceptual prototype asset | Integrated — **Pending client replace** |
| **Architecture** | `arch-circular-facade.jpg`, `arch-timber-louver-portrait.jpg`, `exhibition-courtyard.jpg`, `arch-stone-timber.jpg`, `arch-streetscape.jpg` | `1344×756`, `864×1152` | `ArchitectureSection`, `GallerySection`, `PropertyDetailDrawer` | Conceptual prototype asset | Integrated — **Pending client replace** |
| **Amenities & Landscape** | `community-walkway.jpg`, `amenity-gate.jpg`, `amenity-garden.jpg` | `1344×756` | `AmenitiesSection`, `ThreeReasonsSection`, `GallerySection` | Conceptual prototype asset | Integrated — **Pending client replace** |
| **Location** | `location-surroundings.jpg` | `1344×756` | `LocationSection` | Conceptual prototype asset | Integrated — **Pending client replace** |
| **Residences & Gallery** | `reason-private-entry.jpg`, `reason-geometric-facade.jpg`, `gallery-staircase-atrium.jpg`, `residences-elevation.jpg` | `1344×756`, `864×1152` | `ThreeReasonsSection`, `GallerySection`, Archive | Conceptual prototype asset | Integrated — **Pending client replace** |
| **Masterplan** | `masterplan-topview.jpg` | `1344×756` | `InteractiveMasterplanSection`, `GallerySection` | Conceptual prototype asset | Integrated — **Pending client CAD/site plan** |
| **Technical CAD Drawings** | `A-01`–`A-10`, `B-01`–`B-10` Ground & First Floor | — | `FloorPlanExplorerSection` (`src/data/floorPlans.ts`) | **Pending** | Schema ready — **0 client CADs supplied** |
| **Brand Materials** | Official Logo, Brand Guidelines | — | `Navbar`, `index.html` favicon/`og:image` | **Pending** | SVG monogram placeholder in use |
