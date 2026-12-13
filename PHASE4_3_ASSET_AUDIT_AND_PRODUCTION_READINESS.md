# PHASE 4.3 — Visual Fidelity, Asset Audit & Production Readiness
## Project: Monolith & Courtyard (20 Contemporary Duplex Row Houses)

> [!IMPORTANT]
> **Motion System Status: FROZEN (Phase 4.2 Verified)**
> No sections were redesigned, no approved animations were altered, and no working ScrollTrigger timelines were modified in Phase 4.3. All 10 files currently in `prototype/public/images/` are **conceptual prototype renders** used for art direction and must not be represented as verified client photography or final construction renders.

---

## 1. Complete Image Inventory (`prototype/public/images/`)

| # | Filename | Dimensions | Aspect Ratio | Size (KB) | Subject | Category | Currently Used In | Authenticity Status |
|---|---|---|---|---|---|---|---|---|
| 1 | `hero-day.jpg` | `1344×756` | `1.78` (16:9) | `729.0` | Contemporary duplex facade in morning daylight (stone, teak louvers, glass balcony, covered parking) | Exterior | `Preloader`, `HeroSection` (By Day), `ArchitectureSection` (Part 1), `ThreeReasonsSection` (`01`), `GallerySection` (`g1`), `PropertyDetailDrawer`, `Navbar` | Conceptual Prototype Render |
| 2 | `hero-evening.jpg` | `1344×756` | `1.78` (16:9) | `736.3` | Contemporary duplex facade at twilight with warm interior & landscape lighting | Exterior | `HeroSection` (By Evening), `EnquirySection`, `Navbar` | Conceptual Prototype Render |
| 3 | `interior-living.jpg` | `1152×864` | `1.33` (4:3) | `758.0` | Double-height living room with travertine wall & glass doors to garden | Interior | `ProjectIntroSection` (Primary), `FloorPlanExplorerSection`, `GallerySection` (`g2`), `PropertyDetailDrawer`, `Navbar` | Conceptual Prototype Render |
| 4 | `arch-stone-timber.jpg` | `1344×756` | `1.78` (16:9) | `868.0` | Close-up of textured stone cladding, vertical teak louvers & glass balcony | Architectural Detail | `ProjectIntroSection` (Secondary), `ArchitectureSection` (Part 3), `ThreeReasonsSection` (`02`), `FloorPlanExplorerSection`, `GallerySection` (`g3`), `Navbar` | Conceptual Prototype Render |
| 5 | `arch-streetscape.jpg` | `1344×756` | `1.78` (16:9) | `827.8` | Internal access road flanked by Row A & Row B duplexes and private parking | Streetscape / Exterior | `AmenitiesSection` (`01`), `FloorPlanExplorerSection`, `GallerySection` (`g4`), `PropertyDetailDrawer` | Conceptual Prototype Render |
| 6 | `residences-elevation.jpg` | `864×1152` | `0.75` (3:4) | `787.3` | Tall portrait corner duplex elevation with timber soffits & glass balcony | Exterior (Portrait) | `ArchitectureSection` (Part 2 Left), `Navbar` | Conceptual Prototype Render |
| 7 | `exhibition-courtyard.jpg` | `864×1152` | `0.75` (3:4) | `775.2` | Tall portrait courtyard garden viewed through timber-framed glass doors | Courtyard / Landscape | `ArchitectureSection` (Part 2 Right), `ThreeReasonsSection` (`03`), `GallerySection` (`g5`), `Navbar` | Conceptual Prototype Render |
| 8 | `amenity-gate.jpg` | `1344×756` | `1.78` (16:9) | `1172.7` | Minimalist gated entrance pavilion in stone and teak wood slats | Exterior / Community | `AmenitiesSection` (`02`), `Navbar` | Conceptual Prototype Render |
| 9 | `amenity-garden.jpg` | `1344×756` | `1.78` (16:9) | `1200.1` | Shaded stone-paved perimeter walking path and garden planting | Landscape | `LocationSection` (Backdrop), `FloorPlanExplorerSection`, `Navbar` | Conceptual Prototype Render |
| 10 | `masterplan-topview.jpg` | `1344×756` | `1.78` (16:9) | `989.9` | Orthogonal top-view 20-house site layout (Row A, Row B, internal road, perimeter green) | Masterplan | `InteractiveMasterplanSection`, `GallerySection` (`g6`), `Navbar` | Conceptual Prototype Render |

---

## 2. Image-to-Section Visual Mapping

| Section | Primary Image | Secondary Image | Container Ratio | Desktop Crop | Mobile Crop | Assigned Reveal Animation | Loading Behaviour |
|---|---|---|---|---|---|---|---|
| **01. Hero** (`#hero`) | `hero-day.jpg` (`1.78`) | `hero-evening.jpg` (`1.78`, By Evening) | `100vw × 100vh` | `object-cover` inside expanding arch (`26vw×38vh → 100vw×100vh`) | `object-cover` full-bleed `100vh` | Pinned GSAP ScrollTrigger expanding arch + opacity crossfade | Preloaded in `Preloader.tsx` (`new Image()`), `SafeImage` immediate paint |
| **02. Storytelling** (`#storytelling`) | `interior-living.jpg` (`1.33`) | `arch-stone-timber.jpg` (`1.78` in `3:4`) | Primary `16:10` / Secondary `3:4` | `object-cover` asymmetric 7/5 spread | Stacked `16:10` & `3:4` | `clip-left` + `scale(1.08→1.0)` & `clip` (`0.18s` delay) + counter-parallax (`-6%→6%` vs `10%→-8%`) | `SafeImage` (`decoding="async"`, zero `opacity: 0` blanking) |
| **03. Community** (`#community`) | `arch-streetscape.jpg` (`1.78`) | `amenity-gate.jpg` (`1.78`) | Both `16:10` | `object-cover` 7/5 offset | Stacked `16:10` | `clip-left` (`data-parallax="10"`) & `clip-right` (`data-parallax="-6"`) | `SafeImage` immediate paint |
| **04. Architecture** (`#architecture`) | `hero-day.jpg` (`1.78`) | `residences-elevation.jpg` (`0.75`), `exhibition-courtyard.jpg` (`0.75`), `arch-stone-timber.jpg` (`1.78`) | Part 1 `100vw×100vh`; Part 2 `3:4` diptych; Part 3 `82vh` | `object-cover` | `object-cover` stacked | Pinned circular mask (`circle(16%→85%)`, `scale 1.14→1.0`); `clip` & `clip-right` diptych; `data-parallax="12"` | `SafeImage` immediate paint |
| **05. Location** (`#location`) | `amenity-garden.jpg` (`1.78`) | — (Radial node schematic) | Full-bleed section | `object-cover` (`opacity-22`) | `object-cover` | `data-parallax="10"` + `draw` schematic line | `SafeImage` immediate paint |
| **06. Masterplan & Living Spaces** (`#masterplan`, `#floor-plans`) | `masterplan-topview.jpg` (`1.78`) | `interior-living.jpg`, `arch-stone-timber.jpg`, `arch-streetscape.jpg`, `amenity-garden.jpg` | `16:9` (Masterplan) / `16:10` (Room) | 1:1 `1600×900` SVG overlay over `object-cover` | Horizontally scrollable map + Row A/B swipe strip | No distracting image animation on Masterplan; crisp tab switch on Floor Plans | `SafeImage` immediate paint |
| **07. Three Reasons** (`#reasons`) | `hero-day.jpg` (`1.78`) | `arch-stone-timber.jpg` (`1.78`), `exhibition-courtyard.jpg` (`0.75` in `16:10`) | `16:10` | `object-cover` 6-col right | Stacked `16:10` | Alternating `clip-left` / `clip-right` + `data-parallax="8"` | `SafeImage` immediate paint |
| **08. Gallery** (`#gallery`) | `hero-day.jpg`, `interior-living.jpg`, `arch-stone-timber.jpg`, `arch-streetscape.jpg`, `exhibition-courtyard.jpg`, `masterplan-topview.jpg` | — | `16:10`, `4:3`, `3:4` | Asymmetric `12-col` grid | Single column | Hover subtle `scale-[1.03]` + Fullscreen Lightbox | `SafeImage` immediate paint |
| **09. Enquiry** (`#enquiry`) | `hero-evening.jpg` (`1.78`) | — | `16:10` | `object-cover` 5-col left | Stacked `16:10` | `clip-center` + `scale-crop` | `SafeImage` immediate paint |

---

## 3. Duplicate, Repeated Composition & Aspect-Ratio Audit

1. **Zero Binary Duplicates:** All 10 files in `public/images/` are distinct files.
2. **Repeated Cross-Section Usage (Expected in Prototype Stage, Flagged for Client Asset Replacement):**
   - `hero-day.jpg` appears in **4** homepage sections (`Hero`, `Architecture Part 1`, `Three Reasons 01`, `Gallery g1`) + `PropertyDetailDrawer`.
   - `arch-stone-timber.jpg` appears in **4** homepage sections (`Storytelling`, `Architecture Part 3`, `Three Reasons 02`, `Gallery g3`) + `FloorPlanExplorer`.
   - `exhibition-courtyard.jpg` appears in `Architecture Part 2`, `Three Reasons 03`, and `Gallery g5`.
   - *Recommendation:* Once client renders arrive, supply unique exterior angles (corner unit vs. mid-row unit, rear garden, terrace) so `Architecture Part 1` and `Three Reasons 01` do not share the exact `Hero` frame.
3. **Aspect-Ratio Mismatches Identified:**
   - `arch-stone-timber.jpg` (`1344×756`, `1.78` landscape) is placed in `aspect-[3/4]` (`0.75` portrait) containers in `ProjectIntroSection.tsx` and `GallerySection.tsx`, cropping ~58% of horizontal width.
   - `exhibition-courtyard.jpg` (`864×1152`, `0.75` portrait) is placed in `aspect-[16/10]` (`1.60`) in `ThreeReasonsSection.tsx` and `aspect-[4/3]` (`1.33`) in `GallerySection.tsx`, cropping vertical height.
   - *Action for Production Asset Pack:* Request dedicated `3:4` portrait renders for portrait slots and `16:10` / `4:3` landscape renders for landscape slots.
4. **Payload Optimization for Production:**
   - Total current image size in `public/images/` is **~8.8 MB** across 10 JPEGs (`amenity-garden.jpg` `1200 KB`, `amenity-gate.jpg` `1173 KB`, `masterplan-topview.jpg` `990 KB`).
   - For production launch, transcode to **WebP/AVIF** with responsive `srcset` (`640w`, `1080w`, `1600w`) targeting `<= 250–350 KB` per image (`<= 450 KB` for Masterplan).

---

## 4. Missing Client Assets & Unverified Project Data Checklist

| Category | Missing Item Required Before Production Launch |
|---|---|
| **Architectural Renders** | Verified daylight & twilight exterior renders (front, corner, mid-row, rear garden), distinct material close-ups (Sangamner stone, teak louvers, glass railing), and verified interior room renders (living, kitchen, master suite, balcony). |
| **Masterplan & CAD** | Clean unlabelled `>= 3000px` top-view site plan render + CAD plot boundary file for `A-01`–`A-10` and `B-01`–`B-10`; verified Ground Floor & First Floor CAD drawings with room dimensions. |
| **Inventory & Pricing** | Confirmed unit-level carpet area, built-up area, plot area, configuration (BHK), facing/orientation, parking count, live availability (`Available`/`Reserved`/`Sold`), and pricing policy. |
| **Location & Amenities** | Verified site address, Google Maps coordinates, confirmed nearby roads/schools/hospitals/landmarks with real drive times, and final list of confirmed community amenities. |
| **Brand & Legal** | Official developer logo (SVG), brand guidelines, downloadable PDF brochure, and **MahaRERA registration number**. |

---

## 5. ERA Residence Visual Fidelity Comparison (Motion Frozen)

- **Preserved Benchmarks:** Persistent rotating top-left emblem, left-edge vertical `%` scroll-progress ruler, top-right stacked `Select a Residence / Enquire / Menu` chrome, pinned expanding arch Hero (`#1B1D1A`), rising curved arch into `#E8E3D9` Storytelling, centered monumental Community thesis, pinned circular mask reveal (`circle(16%→85%)`) in Architecture, vertically-offset `3:4` diptych, horizontal Location schematic track, and dark Basalt Consultation closing.
- **Monolith & Courtyard Differentiation:** Grounded in `#F3EFE7` Travertine, `#E8E3D9` Drafting, `#1B1D1A` Basalt, `#8C6849` Teak, and `#4A5D4E` Sage (no ERA burgundy branding, no ERA cookies card, no ERA photography).

---

## 6. Final Production-Readiness Assessment

- **Frontend Architecture & Motion:** **Production-Ready** (zero TypeScript errors, clean `137.54 kB` gzipped JS bundle, frozen GSAP/ScrollTrigger + Lenis choreography, `prefers-reduced-motion` compliant, zero overflow across `1440×900`, `1024×768`, `768×1024`, `390×844`, and `360×800`).
- **Functional Completeness:** **100% Preserved** (all 20 residences `A-01`–`B-10`, Row A/B & Availability/Position filters, `PropertyDetailDrawer`, 3-unit `ComparisonModal`, `FloorPlanExplorer`, `Gallery` lightbox, `Enquiry` form with Email & Message + unit prefill, and Mobile Navigation).
- **Production Launch Blockers (Client-Dependent):** Client architectural asset replacement + WebP/AVIF compression, verified unit/location/RERA data ingestion, and CMS/CRM backend hookup (Phase 5).
