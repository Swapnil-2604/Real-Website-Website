# MONOLITH & COURTYARD — COMPLETE PROJECT BRIEF & HANDOFF
**Purpose of this document:** Paste or share this file with any AI assistant or developer so they immediately understand what **Monolith & Courtyard** is, what has been built from Phase 1 through Phase 7, what is frozen/preserved, and what remains pending before production launch.

---

## 1. What the Project Is

**Monolith & Courtyard** is an editorial, architectural digital experience for a private gated residential community consisting of **20 contemporary duplex row houses**:
- **Row A:** `A-01` through `A-10` (10 duplexes, with `A-01` and `A-10` as Corner units)
- **Row B:** `B-01` through `B-10` (10 duplexes, with `B-01` and `B-10` as Corner units)
- **Architectural Character (from reference direction):** Contemporary geometric elevations, Sangamner grey-brown stone cladding, warm teak timber louvers and soffits, frameless glass balcony railings, private ground-level entrances, individual covered parking, internal access avenue, and landscaped courtyards.

**Design & UX Benchmark:**
- Visual & motion inspiration: **ERA Residence** (`https://www.era-residence.com/`) — full-viewport architectural compositions, Stone Portal opening, circular scroll-driven mask reveal, editorial serif typography, minimal corner chrome navigation, and light/dark visual rhythm.
- Information architecture inspiration: **Safa Almukayman** — interactive masterplan plot selection, filtering, property detail drawer, unit comparison, floor-plan exploration, and unit-prefilled enquiry.

---

## 2. Tech Stack & Repository Layout

- **Workspace Root:** `d:\internship data\real estate\website\`
- **Frontend App Root:** `d:\internship data\real estate\website\prototype\`
- **Stack:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + GSAP / ScrollTrigger + Lenis smooth scroll + Lucide icons.
- **Git State:**
  - `master`: checkpointed at commit `011ca06` (tagged `phase-6-deployment-prepared`)
  - Active working branch: `phase-7-client-integration`

### Design System Tokens (`prototype/src/index.css`)
- **Colors:**
  - Travertine (Light Surface): `#F3EFE7`
  - Drafting (Warm Stone Surface): `#E8E3D9`
  - Basalt (Dark Surface / Ink): `#1B1D1A`
  - Teak (Primary Accent): `#8C6849`
  - Sage (Secondary Accent): `#4A5D4E`
- **Typography:**
  - Display: `Instrument Serif` (`.font-serif-display`)
  - Body / UI: `Plus Jakarta Sans`
  - Technical / Micro-labels: `IBM Plex Mono` (`.font-mono-tech`)

---

## 3. What Has Been Built (Sections & Features)

`prototype/src/App.tsx` renders **11 live sections** plus interactive modals/drawers:

1. **Stone Portal Preloader & Cinematic Hero (`Preloader.tsx`, `HeroSection.tsx` — `#hero`):**
   - Basalt `#1B1D1A` opening slit expanding into full-bleed architectural hero (`hero-day.jpg` / `hero-evening.jpg` with live **By Day / By Evening** toggle), skip/fallback support, and `prefers-reduced-motion` bypass.
2. **Project Storytelling (`ProjectIntroSection.tsx` — `#storytelling`):**
   - Asymmetric editorial layout pairing `interior-living.jpg` (`16:10`) and `story-courtyard-portrait.jpg` (`3:4`) with independent scroll parallax and clip-path reveals.
3. **Community (`AmenitiesSection.tsx` — `#community`):**
   - Image-led presentation of internal landscaped walkways (`community-walkway.jpg`) and gated entrance pavilion (`amenity-gate.jpg`).
4. **Architecture (`ArchitectureSection.tsx` — `#architecture`):**
   - **Part 1:** Pinned GSAP ScrollTrigger circular mask expansion (`circle(16%)` → `circle(85%)`, reversing smoothly) revealing `arch-circular-facade.jpg`.
   - **Part 2:** Offset `3:4` architectural diptych (`arch-timber-louver-portrait.jpg` & `exhibition-courtyard.jpg`).
   - **Part 3:** Full-bleed architectural statement (`arch-stone-timber.jpg`) with enquiry CTA.
5. **Real-Life Location (`LocationSection.tsx` — `#location`):**
   - Atmospheric surroundings backdrop (`location-surroundings.jpg`) with `[Project Location]` and landmark slots explicitly marked `PENDING` client verification.
6. **Interactive 20-House Masterplan (`InteractiveMasterplanSection.tsx` — `#masterplan`):**
   - Top-view site render (`masterplan-topview.jpg`) with 1:1 SVG plot overlays for all 20 units (`A-01`–`A-10`, `B-01`–`B-10`).
   - Filters: All / Row A / Row B, Available Only, All Plots / Corner / Mid-Row (state preserved across drawer open/close).
   - Mobile horizontal masterplan + synchronized Row A/B swipe strip.
   - Opens `PropertyDetailDrawer.tsx` (unit preview, media tabs, highlights, `Prototype:` status badge, compare toggle, pricing enquiry trigger) and `ComparisonModal.tsx` (up to 3 units side-by-side).
7. **Floor Plan Explorer (`FloorPlanExplorerSection.tsx` — `#floor-plans`):**
   - Ground Floor / First Floor switcher with clickable room hotspots, `Inspect Plan` full-screen zoom modal, and `UNIT_FLOOR_PLANS` (`src/data/floorPlans.ts`) CAD-ready registry.
8. **Three Reasons (`ThreeReasonsSection.tsx` — `#reasons`):**
   - 01 Private Residences (`reason-private-entry.jpg`), 02 Contemporary Architecture (`reason-geometric-facade.jpg`), 03 Landscaped Living (`amenity-garden.jpg`).
9. **Curated Gallery (`GallerySection.tsx` — `#gallery`):**
   - Category filters (`All`, `Exterior`, `Interior`, `Details`, `Site Plan`) and full-screen keyboard-accessible Lightbox.
10. **Enquiry & Consultation (`EnquirySection.tsx` — `#enquiry`):**
    - Schedule Site Visit / Request Pricing tabs, residence prefill from masterplan/drawer, client-side validation (`validateEnquiry`), mandatory consent checkbox (`enquiry-consent`), hidden honeypot spam field, 8s rate-limit cooldown, and integration-ready `submitEnquiry()` (`src/services/enquiryService.ts`).
11. **Brand Closing & Footer (`EnquirySection.tsx` Part 10 + `<footer>` in `App.tsx`):**
    - Persistent `Navbar.tsx` (rotating `M` emblem, `Select a Residence`, `Enquire`, `Menu` full-screen index overlay, mobile scrolled frosted backdrop) and `ScrollProgressRuler.tsx`.

---

## 4. Key Architecture, Performance, Accessibility & Deployment Files

- **Data & Asset Layer:**
  - `prototype/src/data/assetManifest.ts` — Registry of all 20 conceptual renders with dimensions, aspect ratios, AVIF/WebP formats, and approval status.
  - `prototype/src/data/projectData.ts` — Centralized metadata with explicit `verified` / `pending` / `illustrative` / `unavailable` tags.
  - `prototype/src/data/residences.ts` — 20 residence records (`A-01`–`B-10`) + `SAMPLE_FLOOR_PLAN_ROOMS`.
  - `prototype/src/data/floorPlans.ts` — 20-unit CAD floor-plan integration registry.
  - `prototype/src/services/enquiryService.ts` — Production-ready `POST /api/enquiry` contract (operates in explicit prototype mode until `VITE_ENQUIRY_ENDPOINT` is set).
- **Image Pipeline (`prototype/src/components/SafeImage.tsx` + `prototype/public/images/`):**
  - 20 original `.jpg` assets (`16.84 MB`) preserved alongside `80` generated responsive variants (`.webp`, `-640.webp`, `.avif`, `-640.avif`, bringing `640w` AVIF total down to `0.73 MB` and full AVIF to `2.30 MB`).
  - Automatic `<picture>` rendering, `loading="lazy"` below the fold, `priority` eager loading for Hero, and error fallback UI.
- **Accessibility (`prototype/src/hooks/useFocusTrap.ts`):**
  - Initial focus, `Tab`/`Shift+Tab` focus trapping, `Escape` dismissal, focus restoration, and body scroll lock across all 5 overlays (`Navbar`, `PropertyDetailDrawer`, `ComparisonModal`, `FloorPlanExplorerSection` zoom modal, `GallerySection` lightbox), plus `:focus-visible` outlines.
- **Deployment & CI:**
  - `prototype/vercel.json` — SPA fallback rewrite, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`), immutable asset caching.
  - `prototype/vite.config.ts` & `prototype/.env.example` — `VITE_ALLOW_INDEXING` (defaults `false` / `noindex, nofollow` for staging) and `VITE_SITE_URL` canonical/OG injection.
  - `.github/workflows/ci-qa.yml` — Cross-browser Playwright CI for Chromium, Firefox, and WebKit.

---

## 5. Strict Rules for Any AI Working on This Repo Next

1. **DO NOT redesign** sections or modify the **Phase 4.2 frozen GSAP/ScrollTrigger motion system** (`src/motion/motionTokens.ts`, `ArchitectureSection.tsx` circular mask timeline, `HeroSection.tsx`, `Preloader.tsx`).
2. **DO NOT invent project data:** Never fabricate pricing, carpet/built-up/plot areas, MahaRERA numbers, possession dates, location distances, amenities, or live sold/available statuses.
3. **DO NOT expose secrets in `VITE_*` variables** or store PII in `localStorage`.
4. **Current Status:** **Integration Architecture Prepared — Client Inputs Pending.**

---

## 6. What Is Still Pending From the Client (Launch Blockers)

1. **Client-Approved Photography / Renders:** Replace the 20 conceptual AI renders in `prototype/public/images/` and update `assetManifest.ts`.
2. **Verified CAD Floor Plans:** Supply Row A (`A-01`–`A-10`) and Row B (`B-01`–`B-10`) Ground/First Floor drawings and verified Site Plan (`src/data/floorPlans.ts`).
3. **Verified Project & Legal Data:** Supply exact address, coordinates, landmarks/distances, pricing, areas, live availability, MahaRERA registration, possession timeline, and official Privacy Policy (`src/data/projectData.ts`, `src/data/residences.ts`).
4. **Live Backend & CRM Endpoint:** Deploy `POST /api/enquiry` (e.g. Vercel Serverless Function + DB + CRM webhook) and set `VITE_ENQUIRY_ENDPOINT`.
5. **Production Domain & Indexing Cutover:** Set `VITE_SITE_URL` and `VITE_ALLOW_INDEXING=true`, update `public/robots.txt` & `public/sitemap.xml`, and verify Firefox/WebKit CI pass in `.github/workflows/ci-qa.yml`.
