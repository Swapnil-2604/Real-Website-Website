# Creative Structure & Experience Architecture
## Premium 20-Unit Duplex Row House Digital Experience (`Row A: A-01–A-10` & `Row B: B-01–B-10`)

> [!IMPORTANT]
> **Strict Epistemic & Scope Discipline**
> - **No code or workspace files have been modified.** This document is the pre-implementation Creative Structure & Experience Architecture awaiting your approval.
> - **Verified Observations** come directly from inspecting `https://safa102.vinode.io/Almukayman/Zone_All` (DOM, `__NEXT_DATA__`, and the supplied full-page screenshot `image12.jpeg`), `https://www.era-residence.com/` (DOM, CSS tokens, JS stack, and `image14.png`), and the architectural direction stated in the brief.
> - **No Unverified Specifications Invented:** Dimensions, prices, distances, RERA numbers, and unconfirmed amenities are explicitly marked as `[PENDING CLIENT INPUT]`.

---

## 1. Reference Analysis: What We Learn vs. What We Reinvent

### 1.1 Safa Almukayman (`safa102.vinode.io/Almukayman/Zone_All`) — Information Architecture & Spatial Depth
**Verified Structure Observed in `image12.jpeg` & Live DOM:**
1. **Band 1 — Full-Viewport Aerial Intro:** High-altitude render, centered brand mark, tagline, single `Explore Offers` pill CTA.
2. **Band 2 — Interactive Building & Unit Selector:** Oblique 3D aerial view with floating building badges (`249-A2`, `249-C1`, `249-A1`) paired with a left floating dark glassmorphic drawer (`Filters`, `Offers: 121`, `Comparison 0`, 2-column unit cards with `Available` status dot, floor plan thumbnail, metrics, Heart/Compare icons).
3. **Band 3 — Project Amenities:** High-altitude 3D map with white circular pin markers + left floating amenity cards (`Male Gym`, `Female Gym`, `Kindergarten Sand`, `Kindergarten Inside`).
4. **Band 4 — Locations:** Wide regional aerial map with white circular category pins + left floating list (`Transport`, `Education & Healthcare`).

**What We Adapt:**
- The **spatial-first mental model**: buyers can explore the entire community visually, filter live inventory, compare units side-by-side, and inspect amenities and location in a unified flow.
- **Structured unit & room data**: room-by-room area breakdowns, clear availability states, and per-unit comparison.

**What We Explicitly Reject / Reinvent:**
- **No dark translucent glassmorphic sidebars** covering 35% of the photography.
- **No 4-level Zone → Building → Floor → Apartment drilldown** (redundant for 20 row houses).
- **No dense 2-column thumbnail grid** of 121 identical cards; each of our 20 duplexes (`A-01`..`B-10`) deserves architectural presence.
- **No continuous fixed-video backdrop** across all sections; instead, each section has its own tactile architectural rhythm.

---

### 1.2 ERA Residence (`era-residence.com`) — Visual Poise & Emotional Pacing
**Verified Design & Motion Observations:**
- **Stack:** Lenis smooth scroll (`1.3.21`), GSAP (`3.15`) + ScrollTrigger + SplitText + CustomEase, Barba.js page transitions.
- **Visual Grammar:** Warm limestone canvas (`#f3f3ec`), high-contrast typographic hierarchy (`Ambroise` display + `Maison Neue Extended` body + `Sloop` script accent), `by day` / `by night` hero mood toggle, and fine `1px` architectural crosshair corner brackets (`.decor`).

**What We Adapt:**
- **Editorial pacing & negative space**: letting architectural renders breathe without UI clutter.
- **Temporal lighting storytelling** (Daylight vs. Evening ambiance) and **materiality-first narrative**.

**What We Explicitly Reject / Reinvent:**
- **No borrowed palette or typography:** We will not use ERA's Velvet Plum (`#340c24`), Powder Sky (`#b5cedb`), Blush Bloom (`#f8bbcb`), or calligraphic script (`Sloop`). Our duplexes are defined by **stone, timber, glass, and landscaped courtyards**, requiring an original, grounded visual language.

---

## 2. Three Original Creative Directions & Recommended Concept

### Direction A: "Monolith & Courtyard" *(Recommended)*
* **Philosophy:** Celebrates the quiet permanence of **stone, warm timber, glass, and landscaped greenery**. The website feels like an architectural monograph that seamlessly transforms into a precision 20-home spatial configurator.
* **Palette:** Warm Travertine `#F3EFE7` (primary canvas), Deep Basalt `#1B1D1A` (primary ink & dark contrast bands), Smoked Teak `#8C6849` (warm accent), Sage Courtyard `#4A5D4E` (availability/landscape accent), Hairline Stone `#D9D3C7`.
* **Typography:** Display: `Instrument Serif` or `Cormorant` (architectural editorial warmth, tight tracking) | UI & Body: `Plus Jakarta Sans` or `General Sans` | Technical Data (Plot IDs `A-01`, areas): `IBM Plex Mono` (tabular numerals).
* **Original Visual Signature:** Asymmetric "architectural folio" framing—generous travertine margins, `1px` stone-colored structural grid lines, and smooth `clip-path` image reveals that mirror the clean geometric elevations of the duplexes.

### Direction B: "Timber & Twilight" (Atmospheric Cinema)
* **Philosophy:** Positions the gated community as an exclusive evening sanctuary where warm interior light glows through glass balconies against dark stone facades.
* **Palette:** Obsidian Slate `#111211`, Warm Charcoal `#1D1E1C`, Brushed Bronze `#C29B6C`, Alabaster `#EDE9E0`.
* **Typography:** `Editorial New` / `Playfair Display` + `Satoshi` + `JetBrains Mono`.
* **Original Visual Signature:** Dark-canvas cinema with horizontal parallax galleries, golden-hour lighting transitions, and backlit architectural floor plan drawings.

### Direction C: "The Parallel" (Swiss Architectural Grid)
* **Philosophy:** Inspired directly by the geometry of `Row A (A-01–A-10)` facing `Row B (B-01–B-10)` across the internal access road. Treats the site as a living architectural blueprint.
* **Palette:** Drafting Chalk `#F8F7F4`, Charcoal Ink `#121314`, Terracotta Stone `#A65236`, Slate Blue `#2E4A62`.
* **Typography:** `Space Grotesk` / `Neue Montreal` + `IBM Plex Mono`.
* **Original Visual Signature:** Split-screen dual-column layouts echoing the two rows, exposed coordinate rulers, and interactive blueprint-to-render wipe transitions.

> [!TIP]
> **Recommended Concept: Direction A — "Monolith & Courtyard"**
> It is 100% original (distinct from both ERA's Mediterranean plum/navy and Safa's dark video-overlay UI), honors the **stone finishes, wooden accents, glass balconies, and landscaped surroundings** of our duplexes, and feels welcoming yet internationally competitive for discerning Indian and NRI homebuyers.

---

## 3. Complete Website Sitemap

```text
/                                   Homepage (10-Section Editorial + Spatial Journey)
├── /masterplan                     Dedicated Full-Screen 20-House Interactive Masterplan
├── /residences                     Filterable Directory of All 20 Duplexes (Row A & Row B)
│   └── /residences/[id]            Individual Duplex Dossier (e.g., /residences/A-01 ... B-10)
├── /architecture                   Deep Dive: Elevations, Stone/Timber/Glass Materiality
├── /lifestyle                      Confirmed Community Amenities, Landscaping & Gated Living
├── /location                       Interactive Connectivity Map & Verified Neighbourhood Pins
├── /gallery                        Curated Media Archive (Exterior, Interior, Details, Video)
├── /specifications                 Verified Technical & Construction Specifications
└── /visit                          Private Site Visit Booking & Sales Concierge
```

---

## 4. Section-by-Section Creative Direction (Homepage: Sections 01–10)

### SECTION 01 — CINEMATIC HERO
* **What the visitor sees:** A full-viewport (`100vh`) architectural hero render (or slow-pushing architectural video loop) showcasing the contemporary duplex facade—stone finish, wooden accents, glass balcony, and landscaped forecourt—with the project wordmark, a concise 1-line positioning statement, a subtle **Daylight / Evening** mood toggle, and a single `Explore the 20 Residences` pill CTA.
* **How the section looks:** Edge-to-edge architectural frame with a soft bottom-up gradient scrim (`rgba(27,29,26,0.45)` to transparent) for crisp `#F3EFE7` typography; zero clutter, zero pop-ups.
* **How it behaves:** Sticky minimal header (`Brand` left | `Architecture · Masterplan · Residences · Location` center | `Schedule Visit` pill right) sits transparently over the hero and transitions to a warm travertine bar on scroll.
* **Animation used:** Preloader curtain lifts smoothly (`0.9s`, `cubic-bezier(0.76, 0, 0.24, 1)`), subtle `scale(1.06 → 1.0)` Ken Burns / camera ease-in on the hero render, and staggered line-mask reveal on the headline.
* **What happens when the visitor interacts:** Clicking **Daylight / Evening** crossfades the hero render (`0.6s`) to show warm interior lighting at dusk; clicking `Explore the 20 Residences` smoothly Lenis-scrolls directly to Section 03 (Interactive Masterplan) or navigates to `/masterplan`.
* **How it connects to the next section:** As the user scrolls, the hero image slightly scales down and tucks upward with parallax (`y: -12%`), unveiling the warm `#F3EFE7` travertine canvas of Section 02.

---

### SECTION 02 — PROJECT INTRODUCTION
* **What the visitor sees:** An asymmetric editorial spread introducing the boutique philosophy: **20 private duplex row houses** arranged in two quiet parallel rows (`Row A` & `Row B`) within a gated community—each with its own entrance, private parking, and landscaped surroundings. Accompanied by 3 clean typographic pillars (`20 Duplexes` | `2 Private Rows` | `Gated Enclave`).
* **How the section looks:** Generous `#F3EFE7` negative space, `1px` hairline dividers (`#D9D3C7`), large serif statement on the left (7 columns), and architectural detail photography + concise narrative on the right (5 columns).
* **How it behaves:** Clean reading cadence with subtle vertical parallax between the text column and the secondary architectural photograph.
* **Animation used:** GSAP `SplitText` line-reveal on the thesis statement + subtle `clip-path: inset(12% 0 0 0 → 0)` image unveil triggered once via `ScrollTrigger`.
* **What happens when the visitor interacts:** Hovering the 3 key pillars reveals micro-context (e.g., *"A-01 to A-10 & B-01 to B-10"*); clicking *"Read Architectural Story"* opens `/architecture`.
* **How it connects to the next section:** A horizontal `1px` stone rule spans the viewport and transitions the canvas from `#F3EFE7` travertine into a calm `#E8E3D9` architectural drafting surface introducing the **Interactive Masterplan**.

---

### SECTION 03 — INTERACTIVE MASTERPLAN *(Core Pillar)*
* **What the visitor sees:** The complete **20-house top-view site layout** clearly displaying **Row A (`A-01` to `A-10`)**, **Row B (`B-01` to `B-10`)**, the **internal access road**, **individual parking bays**, **landscaped surroundings**, and **gated entry**. Above/beside it sits a clean, non-intrusive filter bar (`All Rows | Row A | Row B`, `All | Available Only`, `Corner | Mid-Row`) and a live count badge (e.g., `Available: [X] of 20`).
* **How the section looks:** Full-bleed or wide-framed (`max-width: 1440px`) photorealistic top-view architectural render with crisp, color-coded interactive plot outlines overlaid 1:1. Zero heavy dark boxes obscuring the map.
* **How it behaves:** Hovering any plot illuminates that duplex footprint, displays a compact floating architectural tag (`A-04 · Available · [Area] · Private Parking`), and dims non-matching plots when filters are active.
* **Animation used:** Smooth `0.25s` SVG stroke/fill transitions on hover; Framer Motion / GSAP spring slide-in (`x: 100% → 0`) for the **Quick-Inspect Property Drawer** when a house is clicked.
* **What happens when the visitor interacts:**
  - **Hover:** Highlights house + shows mini floating summary card.
  - **Click House (`A-04`):** Opens a clean right-hand **Quick-Inspect Drawer** with house-specific renders, Ground/First floor plan preview, availability status, `+ Compare` toggle, `Request Pricing` button, and `Open Full Dossier` (`/residences/A-04`).
  - **Click `+ Compare` (up to 3 houses):** Activates a sleek bottom floating **Comparison Pill** (`Compare (2/3) →`) that opens a side-by-side comparison modal/sheet.
* **How it connects to the next section:** Below the masterplan, a contextual transition bar (*"From Site Plan to Stone & Timber"*) smoothly darkens or shifts focus into Section 04's close-up architectural showcase.

---

### SECTION 04 — ARCHITECTURE AND DESIGN
* **What the visitor sees:** A curated, large-format showcase of the actual duplex architecture: **front elevation**, **side elevation**, **modern geometric facades**, **stone finishes**, **wooden architectural accents**, **glass balcony railings**, **private entrances**, **individual parking**, and **landscaping**.
* **How the section looks:** Pinned split-screen or editorial chapter layout—left side holds fixed architectural chapter titles (`01 / Geometric Elevation`, `02 / Stone & Timber`, `03 / Glass & Light`, `04 / Private Arrival & Parking`); right side displays oversized high-resolution renders (`16:10` and `4:5` frames).
* **How it behaves:** As the visitor scrolls, the right-hand imagery transitions smoothly between elevation views and material close-ups while the left-hand index highlights the active chapter.
* **Animation used:** GSAP `ScrollTrigger` pinning (`pin: true` on desktop) with smooth crossfade + vertical parallax (`yPercent: -8`) on architectural frames.
* **What happens when the visitor interacts:** Visitors can click any chapter index (`01`–`04`) to jump directly to that architectural feature, or click any image to open a full-screen architectural lightbox with zoom.
* **How it connects to the next section:** The final frame zooms into an interior/balcony threshold, naturally leading into Section 05 (**Residence Exploration**—stepping *inside* the duplex).

---

### SECTION 05 — RESIDENCE EXPLORATION
* **What the visitor sees:** An interactive **Inside the Duplex** explorer allowing visitors to switch between **Ground Floor Plan** and **First Floor Plan** (plus Terrace/Site Context if applicable), inspect **individual room details**, view **interior visualizations**, and read **room configurations & measurements** (`[Pending Client Input]`).
* **How the section looks:** Clean two-column architectural studio layout: left column displays the interactive 2D/3D floor plan with clickable room hotspots (`01 Living`, `02 Kitchen`, `03 Master Suite`, `04 Glass Balcony`, `05 Private Parking`); right column displays the selected room's interior render, dimensions, and finish notes.
* **How it behaves:** Switching between `Ground Floor` and `First Floor` swaps the floor plan and updates the room list; if multiple typologies exist (e.g., Corner vs. Mid-Row), a typology selector pill sits at the top.
* **Animation used:** Smooth `opacity` + subtle `scale(0.98 → 1)` floor-plan crossfade (`0.35s`) and animated SVG hotspot pulse rings.
* **What happens when the visitor interacts:** Clicking a room hotspot on the plan (or in the room list) highlights that zone on the plan and updates the right-hand interior visualization and measurement card. Clicking `Explore Individual Houses` routes to `/residences`.
* **How it connects to the next section:** Stepping out from the ground-floor garden/entrance transitions seamlessly into Section 06 (**Amenities and Lifestyle**).

---

### SECTION 06 — AMENITIES AND LIFESTYLE
* **What the visitor sees:** An atmospheric horizontal or staggered editorial showcase of **confirmed community features**—starting with the verified site elements (**Gated Entrance & Security**, **Landscaped Gardens**, **Internal Access Road & Walking Spaces**, **Individual Private Parking**) and expanding **only** to client-confirmed amenities (`[Pending Client Input]`).
* **How the section looks:** Each amenity gets a dedicated large-format visual card (`60vw` or `4:3` editorial frame) with a concise title and 2-line experiential description—**never** a generic 3x3 icon grid.
* **How it behaves:** On desktop, vertical scroll drives a smooth horizontal gallery track (or staggered 2-column parallax); on mobile, native horizontal snap-swipe cards.
* **Animation used:** GSAP `ScrollTrigger` horizontal scroll scrub (`scrub: 1`) with subtle image counter-parallax inside each frame.
* **What happens when the visitor interacts:** Clicking an amenity card expands a brief detail overlay or highlights where that amenity sits on the community masterplan.
* **How it connects to the next section:** The final landscaped community card dissolves into a clean map-coordinate transition introducing Section 07 (**Location and Connectivity**).

---

### SECTION 07 — LOCATION AND CONNECTIVITY
* **What the visitor sees:** A clean, custom-styled interactive location map centered on the development, paired with expandable category panels: **Roads & Highways**, **Educational Institutions**, **Hospitals**, **Shopping & Lifestyle**, and **Key Landmarks** (`[All distances and place names pending client confirmation — note: real estate.docx mentions "Highway touch gahunje stadium backside" which requires verification]`).
* **How the section looks:** Asymmetric `65%` custom-styled monochrome/stone-toned interactive map + `35%` expandable accordion panel on `#F3EFE7` travertine.
* **How it behaves:** Expanding a category (e.g., *Roads & Highways*) reveals verified landmarks and drops/highlights corresponding architectural pins on the map.
* **Animation used:** Smooth accordion height transitions (`0.35s`, `power2.out`) and animated map camera pan/fly-to (`easeTo`) when a landmark is clicked.
* **What happens when the visitor interacts:** Clicking any landmark in the list pans the map to its pin and opens a clean info tooltip with verified travel context; clicking `Open in Google Maps` launches external navigation.
* **How it connects to the next section:** A clean typographic bridge (*"Experience Every Angle"*) leads into Section 08 (**Gallery and Visual Experience**).

---

### SECTION 08 — GALLERY AND VISUAL EXPERIENCE
* **What the visitor sees:** A curated, filterable visual archive organized by **Exterior Renders**, **Interior Renders**, **Architectural Details**, **Landscape**, and **Project Videos / Walkthroughs**.
* **How the section looks:** Editorial masonry/asymmetric grid (mixing wide `16:9` hero frames with `4:5` architectural detail portraits) on a `#1B1D1A` Deep Basalt contrast band so imagery pops with gallery-grade luminance.
* **How it behaves:** Category filter pills at the top smoothly filter the grid without page reload; videos show a custom minimal play button (`▶ Walkthrough`).
* **Animation used:** Staggered fade-up (`y: 24px → 0`) on filter change; smooth full-screen **Lightbox** with keyboard arrow navigation and pinch-to-zoom.
* **What happens when the visitor interacts:** Clicking any image or video opens the full-screen Lightbox with caption, unit/elevation tag, and next/previous controls.
* **How it connects to the next section:** The dark gallery band transitions cleanly back to `#F3EFE7` travertine for Section 09 (**Project Specifications**).

---

### SECTION 09 — PROJECT SPECIFICATIONS
* **What the visitor sees:** A crisp, scannable, architectural specification dossier displaying **only verified project facts**:
  - Total Residences: **20 Duplex Row Houses** (`Row A: A-01 to A-10`, `Row B: B-01 to B-10`).
  - Community Layout: **Gated Community, Internal Access Road, Landscaped Surroundings, Individual Parking**.
  - Observed Architectural Direction *(pending final client spec sheet)*: **Contemporary Duplex Architecture, Modern Geometric Facades, Stone Finishes, Wooden Accents, Glass Balconies, Private Entrances**.
  - `[Pending Client Confirmation]`: House configurations, carpet/built-up/plot areas, structural/material brands, MahaRERA number, possession timeline.
* **How the section looks:** Precision 2-column Swiss architectural ledger with `1px` `#D9D3C7` horizontal rules and `IBM Plex Mono` tabular values.
* **How it behaves:** Expandable accordion rows for detailed material/structural categories so the page stays compact yet thorough.
* **Animation used:** Subtle hairline draw-in (`scaleX: 0 → 1`) on scroll; smooth accordion reveal.
* **What happens when the visitor interacts:** Users can expand specification categories or click `Download Project Dossier (PDF)` (if brochure is supplied).
* **How it connects to the next section:** A direct, calm prompt (*"Experience the Architecture in Person"*) flows into Section 10 (**Enquiry and Site Visit**).

---

### SECTION 10 — ENQUIRY AND SITE VISIT
* **What the visitor sees:** A refined, low-friction conversion studio with two clear actions: **Schedule a Private Site Visit** and **Request Pricing / Brochure**, featuring a **Preferred House Selector** (`Any / Row A / Row B / Specific Unit A-01..B-10`), **Name**, **Phone / WhatsApp**, **Preferred Date**, and a direct **WhatsApp Concierge** button.
* **How the section looks:** Balanced 2-column layout—left side shows a serene twilight architectural render + direct sales concierge contact details; right side houses the clean, bordered travertine form.
* **How it behaves:** If the visitor arrived here from a specific house (e.g., clicking `Request Pricing` on `B-03`), the `Preferred House` dropdown is automatically pre-selected to `B-03`.
* **Animation used:** Subtle focus-ring transitions, inline validation states, and a calm confirmation state upon submission.
* **What happens when the visitor interacts:** Submitting sends the lead to the CMS/CRM with unit context and displays an immediate confirmation + optional calendar/WhatsApp follow-up link.
* **How it connects to the footer:** Seamlessly anchors into the minimal architectural footer (Navigation links, Verified RERA/Legal disclosures, Copyright).

---

## 5. Detailed Homepage Wireframe (Desktop & Mobile Proportions)

```text
+-------------------------------------------------------------------------+
| [BRAND MARK]      Architecture  Masterplan  Residences  Location  [Visit]|
+-------------------------------------------------------------------------+
| 01. CINEMATIC HERO (100vh)                                              |
|     Full-Bleed Duplex Render (Daylight / Evening Toggle)                |
|     Headline + 1-Line Positioning + [Explore the 20 Residences]           |
+-------------------------------------------------------------------------+
| 02. PROJECT INTRODUCTION (#F3EFE7 Travertine)                           |
|  [7 Col: Serif Thesis & Vision]   |  [5 Col: Architectural Detail Img]  |
|  [20 Duplexes]  [2 Rows: A & B]   |  [Gated Enclave]                    |
+-------------------------------------------------------------------------+
| 03. INTERACTIVE MASTERPLAN (#E8E3D9 Drafting Surface)                   |
|  Filters: [All | Row A | Row B] [Available Only] [Corner|Mid] [Avail: X]|
|  +-------------------------------------------+  +---------------------+ |
|  |  TOP-VIEW 20-HOUSE INTERACTIVE MAP        |  | QUICK-INSPECT DRAWER| |
|  |  [A-01] [A-02] ... [A-10]  (Row A)        |  | (Opens on Click)    | |
|  |  ======== Internal Access Road =========  |  | House A-04 [Avail]  | |
|  |  [B-01] [B-02] ... [B-10]  (Row B)        |  | Renders | FloorPlan | |
|  +-------------------------------------------+  | [+Compare] [Enquire]| |
|  [Sticky Bottom Comparison Pill when >=1 selected: Compare (2/3)]       |
+-------------------------------------------------------------------------+
| 04. ARCHITECTURE & DESIGN (Pinned Split-Screen)                         |
|  [4 Col: Sticky Index 01..04]     |  [8 Col: Large Elevation & Material]|
|   01 Geometric Elevation          |   Stone, Timber, Glass, Parking     |
+-------------------------------------------------------------------------+
| 05. RESIDENCE EXPLORATION (Inside the Duplex)                           |
|  [Tabs: Ground Floor | First Floor]                                     |
|  [6 Col: Interactive Floor Plan]  |  [6 Col: Selected Room Render+Dims] |
+-------------------------------------------------------------------------+
| 06. AMENITIES & LIFESTYLE (Horizontal Scroll Track)                     |
|  [Card 1: Gated Entry] [Card 2: Landscaped Gardens] [Card 3: Road/Walk] |
+-------------------------------------------------------------------------+
| 07. LOCATION & CONNECTIVITY                                             |
|  [7 Col: Custom Interactive Map]  |  [5 Col: Expandable Categories]     |
+-------------------------------------------------------------------------+
| 08. GALLERY & VISUAL EXPERIENCE (#1B1D1A Deep Basalt)                   |
|  [Filter: All | Exterior | Interior | Details | Video]                  |
|  [Asymmetric Editorial Masonry Grid -> Fullscreen Lightbox]             |
+-------------------------------------------------------------------------+
| 09. PROJECT SPECIFICATIONS (Swiss Architectural Ledger)                 |
|  [2-Column Tabular Rows with 1px Hairlines + Expandable Details]        |
+-------------------------------------------------------------------------+
| 10. ENQUIRY & SITE VISIT                                                |
|  [5 Col: Twilight Image+WhatsApp] |  [7 Col: Form w/ Pre-filled Unit]   |
+-------------------------------------------------------------------------+
| FOOTER: Sitemap · Verified Address · RERA Disclosure · Privacy/Terms    |
+-------------------------------------------------------------------------+
```

---

## 6. Masterplan Interaction Concept & Technical Evaluation

### Evaluation of Approaches
1. **Pure SVG:** Fast (`<100KB`), crisp vector plots, trivial CMS color binding, but lacks photorealistic depth (trees, stone textures, shadows).
2. **HTML5 Canvas:** Good for 2D pan/zoom, but harder for accessible DOM focus states, SEO, and crisp responsive text overlays than SVG.
3. **Real-Time Three.js / WebGL:** Impressive 3D orbit, but heavy (`5–25MB` GLB), drains mobile battery, and risks stuttering on mid-range Indian Android devices.
4. **Hybrid Approach *(Recommended)*:** **High-Resolution Photorealistic Top-View Architectural Render (`WebP/AVIF`) + Precision 1:1 Aligned Interactive SVG Overlay**.
   - **Why it wins:** Photorealism of 3D rendering + `<500KB` total payload + 60fps on every smartphone + effortless CMS synchronization (each `<polygon id="A-01">` reads its `status` directly from the CMS).
   - **Optional Enhancement:** Layer a **Day / Evening** base render crossfade underneath the exact same SVG polygon coordinates.

### Core Masterplan Capabilities
- **Row Selection:** One-tap filter pills (`All`, `Row A (A-01–A-10)`, `Row B (B-01–B-10)`).
- **House Selection & Availability:** Live status colors (`Available` = Sage `#4A5D4E`, `Reserved` = Amber `#D9822B`, `Sold` = Muted Slate `#7A7D78`).
- **Property Info & Images:** Clicking any unit opens the **Quick-Inspect Drawer** with unit-specific renders, floor plan tabs, specifications, and `Request Pricing`.
- **House Comparison:** Users can toggle `+ Compare` on up to **3 houses** (e.g., comparing `A-01` Corner vs. `A-05` Mid-Row vs. `B-01`) in a clean side-by-side comparison modal.

---

## 7. Property Detail Experience (`/residences/[id]`)

Every house (`A-01` through `B-10`) has a dedicated, shareable URL:
1. **Header Strip:** `Masterplan / Row A / Residence A-01`, Status Badge, Key Metrics (`Plot Area`, `Carpet Area`, `Built-up Area`, `Configuration`, `Facing`, `Parking`).
2. **Media Switcher:** Toggle between Exterior Elevation, Interior Renders, and Walkthrough Video.
3. **Interactive Floor Plan Viewer:** Switch `Ground Floor` ↔ `First Floor`, click room hotspots for dimensions and interior previews, or open full-screen zoom.
4. **Contextual Site Mini-Map:** Highlights where that specific house sits in Row A or Row B relative to the gate and internal road.
5. **Conversion Bar:** `Request Pricing for A-01`, `Schedule Private Visit`, `Add to Compare`, `Share on WhatsApp`.

---

## 8. Interaction & Motion System Recommendation

| Technology | Role in Our Stack | Why Included / Excluded |
| :--- | :--- | :--- |
| **Lenis** | Inertial smooth scrolling (desktop) | Creates ERA-grade editorial pacing without hijacking native touch scroll on mobile. |
| **GSAP + ScrollTrigger** | Pinned architectural chapters (Sec 04), horizontal amenities track (Sec 06), image parallax & `clip-path` wipes | Industry gold standard for deterministic scroll choreography. |
| **Framer Motion** | UI state transitions (Quick-Inspect Drawer, Comparison Modal, Floor Plan tabs, Filter pills) | Clean React component enter/exit animations (`AnimatePresence`) without conflicting with GSAP ScrollTrigger. |
| **Image Masking & Parallax** | `clip-path` reveals & subtle `8–12%` inner image parallax | Evokes architectural framing without GPU-heavy WebGL shaders. |
| **Three.js / WebGL** | **Excluded for MVP** (Optional Phase 2 add-on only if client supplies lightweight `<5MB` GLB) | Avoids mobile lag and long loading screens on Indian 4G networks. |
| **Accessibility** | `prefers-reduced-motion: reduce` | Disables scrub/parallax motion and falls back to instant clean fades. |

---

## 9. Responsive Experience Strategy (Desktop vs. Tablet vs. Mobile)

We will **not** simply shrink the desktop layout:

* **Desktop (`>= 1024px`):**
  - Lenis smooth scroll active; pinned split-screen Architecture section (Sec 04); horizontal scroll-linked Amenities track (Sec 06).
  - Masterplan fills `85vh` with hover preview popovers and right-hand slide-over Quick-Inspect Drawer.
* **Tablet (`768px–1023px`):**
  - Pinned sections convert to stacked `2-column` grids; touch-friendly tap targets (`>= 44px`) on masterplan plots; bottom sheet for Quick-Inspect.
* **Mobile (`< 768px`):**
  - Native OS scrolling (Lenis disabled for crisp iOS/Android momentum).
  - **Masterplan Mobile Ergonomics:** Pinch-to-zoom / pan top-view map paired with a **synchronized horizontal swipeable Row A / Row B unit pill strip** below the map—so thumb navigation is effortless even on small screens.
  - **Amenities & Gallery:** Native CSS `scroll-snap-type: x mandatory` horizontal swipe cards.
  - **Sticky Bottom Action Bar:** Compact `Masterplan` | `Visit / Enquire` bar appearing after the hero.

---

## 10. Technical Recommendations

* **Frontend:** **Next.js (App Router, TypeScript)** + **Tailwind CSS** (SSR/SSG for SEO on all 20 `/residences/[id]` pages, `next/image` AVIF/WebP optimization).
* **Headless CMS:** **Sanity.io** or **Strapi v5** (proven on Safa/Vinode) so the sales team can update unit availability (`Available / Reserved / Sold`), pricing, and construction photos in real time without developer intervention.
* **Leads & Notifications:** Form submissions stored in PostgreSQL/Supabase + instant webhook to sales team (Email / WhatsApp / CRM).
* **Video & Media:** Adaptive streaming (Mux or Cloudflare Stream) for hero/walkthrough videos; CDN image delivery.

---

## 11. Required Architectural Assets & Missing Client Information

### 11.1 Required Assets Checklist
1. **Top-View Masterplan Render:** Clean, unlabelled, high-res (`>= 3000px` wide) top-view render (Daylight + optional Evening) + CAD/PDF plot boundary reference for `A-01`–`A-10` and `B-01`–`B-10`.
2. **Hero Media:** `16:9` high-res architectural render (Day + Evening) and/or `10–15s` seamless looping exterior video (`<= 15MB` source).
3. **Architecture & Elevations:** Front elevation, side elevation, close-up renders of stone finish, wooden accents, glass balcony, private entrance, parking, and streetscape.
4. **Floor Plans & Interiors:** Clean 2D/3D Ground Floor & First Floor plans for each house typology + interior room renders.
5. **Brand Kit:** Official project name, logo (SVG), brand guidelines, and downloadable PDF brochure (if applicable).

### 11.2 Missing Client Information *(Must Be Confirmed — Zero Assumptions Made)*
- **Project Identity & Legal:** Official project name, developer entity, and **MahaRERA registration number**.
- **Verified Location & Connectivity:** Exact site address, Google Maps coordinates, confirmation of the *"Highway touch gahunje stadium backside"* note in `real estate.docx`, and verified nearby schools, hospitals, roads, and lifestyle hubs.
- **Unit-Level Inventory (`A-01` to `B-10`):** Exact plot area, carpet area, built-up area, configuration (BHK), facing/orientation, parking count, corner vs. mid-row differences, current availability, and pricing display policy.
- **Confirmed Amenities & Material Specs:** Final list of community amenities, verified stone/timber/glass/structural specifications, and possession timeline.

---

## 12. Development Roadmap (Post-Approval)

1. **Phase 1 (Complete):** Research, Reference Analysis & Experience Architecture *(Current Document)*.
2. **Phase 2 — UI/UX & Interactive Prototype:** High-fidelity Figma design system ("Monolith & Courtyard"), clickable masterplan & mobile prototypes *(Requires client assets & confirmed data)*.
3. **Phase 3 — CMS & Data Modeling:** Sanity/Strapi schema setup for 20 residences, amenities, location pins, and lead capture.
4. **Phase 4 — Frontend & Motion Build:** Next.js build, GSAP/Lenis choreography, Hybrid SVG Masterplan, Comparison & PDP pages.
5. **Phase 5 — QA, Mobile Performance & Launch:** Real-device testing on 4G mobile, Core Web Vitals tuning, SEO/RERA verification, and production deployment.
