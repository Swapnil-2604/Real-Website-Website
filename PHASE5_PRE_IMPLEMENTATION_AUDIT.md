# PHASE 5 — PRE-IMPLEMENTATION AUDIT
## Monolith & Courtyard | Client Asset Integration & Production Readiness

**Audit Date:** 2026-12-13  
**Scope:** Full codebase, `public/images/`, `src/data/`, `src/components/`, `index.html`, `package.json`, and security/accessibility posture.

---

## 1. Existing Assets & Locations

- **Image Library (`prototype/public/images/`):**
  - 20 conceptual architectural renders (`.jpg`, `16.84 MB` total) with 80 responsive variants (`-640.webp`, `.webp` at `3.43 MB` / `1.05 MB`, `-640.avif`, `.avif` at `2.30 MB` / `0.73 MB`), served via `<SafeImage>` `<picture>` elements.
  - All 20 files are AI-generated conceptual renders; **0 client-supplied photographs or renders** have been provided to date.
- **Mounted Sections (`prototype/src/App.tsx`):**
  1. `Preloader` + `HeroSection` (`#hero`)
  2. `ProjectIntroSection` (`#storytelling`)
  3. `AmenitiesSection` (`#community`)
  4. `ArchitectureSection` (`#architecture` — 3 parts incl. circular mask)
  5. `LocationSection` (`#location`)
  6. `InteractiveMasterplanSection` (`#masterplan` — 20 SVG plots `A-01`–`A-10`, `B-01`–`B-10`)
  7. `FloorPlanExplorerSection` (`#floor-plans`)
  8. `ThreeReasonsSection` (`#reasons`)
  9. `GallerySection` (`#gallery`)
  10. `EnquirySection` (`#enquiry`)
  11. `<footer>`

---

## 2. Missing Client Assets

- **Exterior Photography / Final Renders:** Client-approved main entrance, front/rear facades, streetscape, aerial, courtyard, and day/evening renders.
- **Interior Photography / Final Renders:** Living, dining, kitchen, staircase, bedrooms, bathrooms, and balcony/terrace.
- **Landscape & Community:** Central landscape, pedestrian pathways, entrance pavilion, community courtyard, and outdoor lighting.
- **CAD / Verified Floor Plans:** Unit-specific Ground Floor & First Floor CAD/SVG/high-res plans for `A-01`–`A-10` and `B-01`–`B-10`, plus verified Site Plan.
- **Brand Assets:** Official project logomark/favicon and social sharing (`og:image`) asset.

---

## 3. Unverified Information & Placeholder Content

| Area | Current State | Verification Status |
|---|---|---|
| **Inventory Statuses** (`src/data/residences.ts`) | Sample `Available` / `Reserved` / `Sold` distribution (14 / 3 / 3) | `illustrative` / `pending` |
| **Areas & Dimensions** (`residences.ts`, `FloorPlanExplorerSection.tsx`) | `"Pending Client Verification"` / `"Sample: Pending CAD"` | `pending` |
| **Pricing** (`PropertyDetailDrawer.tsx`, `ComparisonModal.tsx`) | `"Pricing on Request (Pending Client Tariff)"` | `pending` |
| **Location & Landmarks** (`LocationSection.tsx`) | `[Project Location]`, `[Highway Corridor]`, `[Transit Access]`, `[Schools]`, `[Healthcare]`, `[Retail & Lifestyle]` all marked `PENDING` | `pending` |
| **Floor Plan Drawings** (`FloorPlanExplorerSection.tsx`) | Inline schematic SVG | `illustrative` |
| **Enquiry Submission** (`EnquirySection.tsx`) | Frontend-only state (`Consultation Logged (Prototype)`); no backend/CRM | `unavailable` (backend pending) |
| **SEO `<title>`** (`index.html`) | `"Monolith & Courtyard — 20 Contemporary Duplex Row Houses (Phase 2 Prototype)"` | Outdated prototype string |

---

## 4. Components Requiring Integration

1. **Centralized Asset & Data Layer (New):**
   - `src/data/assetManifest.ts` — Typed registry of all 20 assets with category, dimensions, aspect ratio, optimized formats, approval status (`conceptual-prototype` vs `client-approved`), and section mapping.
   - `src/data/projectData.ts` — Centralized project identity, verification-status-tagged metadata (`verified`, `pending`, `illustrative`, `unavailable`), location milestones, and contact/legal placeholders.
   - `src/services/enquiryService.ts` — Integration-ready submission interface (without invented endpoints/credentials) + validation helpers.
2. **Floor Plan Zoom & Unit-Specific CAD Readiness (`FloorPlanExplorerSection.tsx`):**
   - Add unit-plan selector support (`A-01`–`B-10` / illustrative fallback) and an accessible zoom/inspection modal while preserving the existing Ground/First Floor & hotspot interactions.
3. **Accessibility (`ComparisonModal.tsx`, `PropertyDetailDrawer.tsx`, `Navbar.tsx`, `EnquirySection.tsx`, `index.css`):**
   - Add `role="dialog" aria-modal="true"` and `Escape`-key dismissal to `ComparisonModal.tsx` and `PropertyDetailDrawer.tsx`.
   - Add email/phone validation, accessible error messages, and duplicate-submit guard in `EnquirySection.tsx`.
   - Add `:focus-visible` outline rules in `index.css`.
4. **SEO & Security (`index.html`, `public/robots.txt`, `public/sitemap.xml`, `vercel.json`):**
   - Update `<title>`, `<meta name="description">`, Open Graph tags, and `robots` staging-safe directives.
   - Add static security headers in `vercel.json`. (`npm audit --omit=dev` confirmed `0 vulnerabilities`.)

---

## 5. Risks, Dependencies & Implementation Sequence

- **Primary Risk:** Accidentally breaking the frozen Phase 4.2 GSAP/ScrollTrigger timelines or `masterplan-topview.jpg` SVG plot alignment. Mitigation: zero changes to `motionTokens.ts`, `ArchitectureSection.tsx` ScrollTrigger logic, `HeroSection.tsx` portal logic, or `svgBox` coordinates.
- **Recommended Sequence:**
  1. Create `src/data/assetManifest.ts`, `src/data/projectData.ts`, and `src/services/enquiryService.ts`.
  2. Wire `ComparisonModal.tsx`, `PropertyDetailDrawer.tsx`, `FloorPlanExplorerSection.tsx`, and `EnquirySection.tsx` to the centralized data/validation/accessibility improvements.
  3. Update `index.html`, `index.css`, `public/robots.txt`, `public/sitemap.xml`, and `vercel.json`.
  4. Run TypeScript, production build, full 5-viewport + accessibility + regression Playwright suite, and generate the 6 required Phase 5 reports.
