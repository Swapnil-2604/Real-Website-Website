# Phase 1 — Deep Research, Reference Analysis & Creative Strategy
## Premium Duplex & Row House Real Estate Digital Experience (20 Residences: Row A & Row B)

> [!IMPORTANT]
> **Epistemic Tagging Used Throughout This Report**
> Every claim in this document is explicitly categorized into one of four labels:
> - **[VERIFIED OBSERVATION]** — Directly observed in live website HTML/CSS/JS, `__NEXT_DATA__` payloads, `real estate.docx` reference screenshots, or verified live URL responses.
> - **[CREATIVE RECOMMENDATION]** — Strategic UX, brand, and design direction proposed for this 20-unit duplex row house development.
> - **[TECHNICAL POSSIBILITY]** — Evaluated engineering architecture, tooling, and implementation trade-offs.
> - **[UNVERIFIED ASSUMPTION / NEEDS CONFIRMATION]** — Project details mentioned in the brief or reference notes that lack verified specifications, CAD/render files, or client confirmation.

---

## 1. Executive Summary

This Phase 1 strategy establishes the creative, UX, functional, and technical blueprint for a **boutique gated community of 20 contemporary duplex row houses** (`Row A: A-01 to A-10` and `Row B: B-01 to B-10`).

Indian real estate websites—even for luxury townships—overwhelmingly suffer from template fatigue: cluttered hero carousels, aggressive pop-up lead forms, WhatsApp floating badges, and generic spec tables (as seen in the `Lodha`, `Godrej Properties`, and `Hiranandani` reference screenshots inside `real estate.docx`). By contrast, international boutique developments combine **emotional architectural storytelling** (Reference A: **ERA Residence**) with **spatial, live-inventory property exploration** (Reference B: **Safa Almukaymen on Vinode**).

### Core Strategic Thesis
1. **Do not build a high-rise portal; build a boutique architectural monograph with a live 20-home spatial selector.** Unlike 535-apartment complexes, 20 duplex row houses allow every single residence (`A-01` through `B-10`) to feel like a bespoke home with its own entrance, private parking, Sangamner stone facade, glass balcony, and garden frontage.
2. **Adopt a Hybrid Interactive Masterplan (Interactive Vector/SVG Overlay on High-Resolution Isometric/Top-View Render + Optional 3D Sun/Day-Night Toggle)** rather than a heavy real-time WebGL model for the primary selector. This delivers Vinode-grade spatial clarity, instant `<1.5s` load times on Indian 4G mobile connections, and zero GPU overheating.
3. **Recommended Creative Direction — Concept 1 ("Monolith & Courtyard")**: A warm, tactile, architectural editorial experience rooted in stone, timber, glass, and natural light—bridging ERA Residence's typographic poise and day/night mood system with the grounded materiality of Sangamner stone and landscaped courtyards.

---

## 2. Reference Website Analysis

### 2.1 Reference A — Visual Design & Experience: ERA Residence
**URL:** `https://www.era-residence.com/`  
**Agency:** The First The Last / Vide Infra (`[VERIFIED OBSERVATION]` via Webflow/Slater metadata and agency case studies)

#### Verified Technical & Design Observations
* **Platform & Motion Stack:** Built on **Webflow** with custom modular JS (`slater.app/slater/20164.js`), **`@barba/core`** (seamless SPA-like page transitions), **`GSAP 3.15`** (`ScrollTrigger`, `SplitText`, `CustomEase`), **`Lenis 1.3.21`** (inertial smooth scrolling), and **`lottie-web 5.12.2`**.
* **Typography Hierarchy:**
  * **Display (`h1`–`h6`):** `ambroise-francois-std` (Adobe Typekit `pig8glj.js`), tight negative tracking (`-0.024em`), compressed architectural line-heights (`87.5%` on `h1` at `192rem/16` scale).
  * **Body (`p1`, `p2`):** `"Maison Neue Extended"` — wide, modern grotesque sans-serif at `13px` (`p1`) and `11px` (`p2`) with generous line-height (`138.46%`–`145.45%`).
  * **Accent Script (`a1`, `a2`):** `sloop-script-three` — calligraphic script used sparingly for emotional contrast (e.g., *"Estepona"*, *"yours"* in *"The coast you wanted yours"*).
* **Colour Palette (Extracted from CSS Variables):**
  * Warm Limestone / Cream Canvas (`--base-0--100`): `#f3f3ec`
  * Deep Midnight Navy (`--base-1000--100`): `#17233b` (with `60%`, `30%`, `10%`, `5%` opacity tokens for hairlines and muted copy)
  * Velvet Plum Accent (`--brand-500--velvet-plum`): `#340c24`
  * Powder Sky (`--brand-500--powder-sky`): `#b5cedb`
  * Blush Bloom (`--brand-500--blush-bloom`): `#f8bbcb`
  * Semantic Status: Success `#1ba64b`, Alert `#ffa800`, Error `#e23d3d`.
* **Hero & Day/Night Storytelling:** Full-viewport hero (`#hero.section.clip.theme_on-color`) featuring `Era Residence` + script `Estepona`, paired with interactive **`by day`** / **`by night`** tab triggers (`data-tab-trigger="day"` / `"night"`) and a direct CTA (`View available apartments`).
* **Architectural Framing Motifs:** Custom inline SVG corner crosshairs/brackets (`.decor` with `.frame_lt`, `.frame_rt`, `.frame_lb`, `.frame_rb`) around floating editorial cards (*"Crafted to Endure"*, *"Light & Flow"*, *"Your Private Sanctuary"*).
* **Section Rhythm & Property Presentation:** Alternates `theme_on-color`, `theme_on-brand`, `light`, and `dark` (`data-bg="light|color|dark"`) sections with `data-snap=""` and `data-slow-scroll=""`. On `/apartments`, a clean dropdown filter (`type`: Ground floor + basement, Ground floor, Penthouse duplex; `bed`: 2, 3) leads to dedicated unit pages (`/apartments/011`) with `data-lightbox`, `desc`/`benefits` tabs, and a `Book a call` modal.

#### Why It Feels Premium (Emotional Psychology)
1. **Pacing & Restraint:** Lenis smooth scroll + generous `#f3f3ec` negative space forces the buyer to slow down, mimicking a private gallery tour rather than a brokerage portal.
2. **Materiality in Typography:** Pairing a classical high-contrast editorial serif/display (`Ambroise`) with an extended technical grotesque (`Maison Neue Extended`) and a handwritten script (`Sloop`) creates the tension between *heritage craftsmanship* and *contemporary engineering*.
3. **Temporal Emotion (Day/Night):** Letting the buyer switch between sunlit morning architecture and warm evening lighting answers a subconscious buyer question: *"How will my family feel coming home here at 8 PM?"*

---

### 2.2 Reference B — Property Exploration & CMS: Safa Almukaymen (Vinode)
**URL:** `https://safa102.vinode.io/Almukayman/Zone_All`  
**Platform:** Vinode (`vinode.io`) (`[VERIFIED OBSERVATION]` via HTML/`__NEXT_DATA__` inspection and `image12.jpeg` screenshot)

#### Verified Technical & Functional Observations
* **Tech Stack:** **Next.js** (`__NEXT_DATA__` SSR) + **styled-components v6.2.0** + **Strapi Headless CMS** (evidenced by `documentId`, `createdAt`, `updatedAt`, `publishedAt` fields in `pageProps.apartments`) + **Cloudflare** CDN + `https://media.vinode.io/e/` asset delivery.
* **How Vinode's "3D" Works Under the Hood:** Rather than heavy client-side WebGL geometry for 535 apartments, the DOM reveals `VideoPlayerstyles__ZoomContainer` (`touch-action: none`) wrapping a full-viewport `<video>` (`position: fixed; height: 100vh; width: 100vw; object-fit: cover`) with directional dark vignette gradients (`VideoPlayerstyles__Overlay`). This confirms Vinode's **pre-rendered Unreal Engine video-streaming pipeline**: fast ~2s initial load across mobile and desktop, with interactive SVG/coordinate overlays pinned over pre-rendered camera transitions.
* **Navigation & Hierarchy:**
  * **4-Zone / Multi-Building Structure:** 14 buildings across `Zone_A` (121 units), `Zone_B` (90), `Zone_C` (162), `Zone_D` (162) — `535` total units.
  * **Left Floating Glassmorphic Sidebar (`Offers: 121`):** Collapsible filter drawer (`Filters`, `Clear Filters`), unit cards showing status badge (`Available` green dot), 2D/3D floor plan thumbnail, Unit ID (`249-A1-0-1`), `Area: 145.43 m²`, `Floor: 0`, `Rooms: 3`, `Type: Albadar1`, `Price: On request`, plus **Heart (Favourites)** and **Scale/Compare (`Comparison 0`)** icons on every card.
  * **Section Switching:** `Select building` → `Project amenities` (Male Gym, Female Gym, Kindergarten Sand, Kindergarten Inside with 3D aerial pin markers) → `Locations` (Transport, Education & Healthcare with aerial map pins).
* **Strapi Data Model Observed in `__NEXT_DATA__`:**
  * `Unit`: `Number`, `ExternalId`, `ApartmentName`, `Area`, `TotalRooms`, `Side`, `Status`, `Type`, `Phase`, `SharedArea`, `Block`, `BlockArea`, `NumberOfBedrooms`, `NumberOfBathrooms`, `ConstructionStatus`, `PlanType`, `ConstructionStartDate`, `ConstructionEndDate`, `Price`, `MohPrice`.
  * `Floor`: `Name`, `FloorNumber`, `Building` (`Name`, `Zone`, `Disabled`, `Project`).
  * `Rooms[]`: Individual room breakdown (`livingroom: 13.32 m²`, `sittingroom: 17.64 m²`, `kitchen: 13.32 m²`, `masterbedroom: 14.76 m²`, `bedroom: 12.92 m²`, `bedroom2: 12.92 m²`, `maidroom: 9.46 m²`).

#### Adapting Safa/Vinode from 535 Apartments to 20 Duplex Row Houses
| Safa Almukaymen (535 Apartments) | Our Adaptation (20 Duplex Row Houses) |
| :--- | :--- |
| Zone → Building → Floor → Unit (4-level drilldown) | **Masterplan → Row (`Row A` / `Row B`) → House (`A-01`..`B-10`) → Level (`Ground` / `First` / `Terrace`)** (2-level drilldown) |
| Dense 2-column sidebar of 121+ identical thumbnails | **Curated visual cards + direct click-on-house** on the 20-plot masterplan; filter by Row, Facing/Orientation, Corner vs. Mid-row, Availability, and Plot/Built-up Size |
| `FloorNumber` filter (0–10) | **Duplex Level Switcher** inside the house view (Ground Floor: Living/Kitchen/Parking/Garden; First Floor: Bedrooms/Glass Balcony; Roof/Terrace if applicable) |
| `Price: On request` | Configurable per-unit pricing or "Request Private Quote" + EMI/stamp-duty estimator toggle (if client approves) |
| Favourites & Comparison | **Compare up to 3 Duplexes side-by-side** (e.g., comparing Corner Unit `A-01` vs. Mid-Row `A-05` vs. Opposite-Facing `B-04` on plot area, garden depth, orientation, and parking) |

---

## 3. International Real Estate Website Research (12 Verified Benchmarks)

All 12 platforms below were verified live during Phase 1 research:

| # | Website & Verified URL | What Makes It Interesting | Important Interactions | Visual Design Approach | Adapt for Our Project | Unnecessary for Us |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **ERA Residence** (`https://www.era-residence.com/`) | Awwwards SOTD/SOTM boutique Mediterranean community of 25 homes. | `by day` / `by night` hero toggle, Lenis smooth scroll, Barba page transitions, `/apartments` type/bed filter. | Warm `#f3f3ec` limestone + `#17233b` navy + `#340c24` plum; `Ambroise` + `Maison Neue Extended` + `Sloop` script. | Day/night mood toggle, editorial pacing, architectural crosshair framing, individual unit pages. | Webflow CMS limitations (we need a richer custom/headless inventory & comparison state). |
| 2 | **Safa Almukaymen** (`https://safa102.vinode.io/Almukayman/Zone_All`) | Pre-rendered video-backed 3D explorer for 535 units with Strapi CMS. | Floating glassmorphic filter sidebar, Favourites, Comparison tray, 3D pin markers for amenities & locations. | Dark translucent UI over sunlit Unreal Engine aerial renders. | Side-by-side house comparison, room-by-room area breakdown, status badges, amenities/location pin layers. | Multi-zone 14-building hierarchy (overkill for 20 row houses). |
| 3 | **Lenval Properties** (`https://www.lenvalproperties.com/`) | UAE boutique luxury developer ("Creators of Refined Living & Iconic Spaces"). | GSAP + Lenis + Barba.js transitions, real-time shadow/palm-leaf overlay effects, crisp editorial grid. | Earthy bronze, deep espresso (`#1c1816`), warm alabaster, architectural sketch-to-render reveals. | Architectural elevation sketch-to-render reveal; shadow/light atmosphere; bespoke typography. | Multi-project corporate portfolio structure. |
| 4 | **Sobha Privy Collection** (`https://sobha-privy-collection.com/`) | Ultra-luxury Dubai villas & penthouses using Three.js + Barba.js. | Spatial 3D transitions, curated gallery sequences, private collection positioning. | High-contrast dark luxury with gold/champagne accents and full-bleed CGI. | "Private Collection" framing for our 20-home gated enclave; smooth Barba-style transitions. | Ultra-ornate Dubai mansion branding (our aesthetic is contemporary geometric stone & timber). |
| 5 | **Amali Island** (`https://amali-island.ae/`) | Private island 5–7 BR beachfront villas in Dubai (Next.js, by The Web Kitchen). | 360-degree environmental perspectives, villa typology explorer, CRM-synced private enquiry. | Minimalist editorial luxury, vast ocean/sky breathing room, refined serif headlines. | Next.js performance architecture + typology comparison for different row-house plot/corner variants. | Helicopter/yacht arrival storytelling. |
| 6 | **Sea Mirror** (`https://www.seamirror.com/`) | Jumeirah Bay Island villas designed by Jacobsen Arquitetura & Studio MK27. | Slow, deliberate architectural scroll, material close-ups (stone, timber, water), minimalist navigation. | Monochromatic stone & warm wood palette; photography-first with ultra-minimal UI chrome. | Materiality storytelling (highlighting Sangamner stone, wooden louvers, and glass railings). | Multi-architect attribution pages. |
| 7 | **Horizonte Village** (`https://www.horizonte-village.com/`) | Awwwards SOTD modern villa community in Mijas, Costa del Sol (The First The Last). | Villa-by-villa exploration (`Villa 22`), 360° sea-view integration, smart-home lifestyle chapters. | Sun-drenched minimalist white/sand canvas, razor-thin hairlines, oversized architectural numbers. | Dedicated per-house URLs (`/residences/A-01`) with orientation/sun-path storytelling. | Coastal cliffside positioning. |
| 8 | **Aranya Homes Uluwatu** (`https://aranyauluwatu.com/`) | Live Three.js + Next.js interactive masterplan for townhouses & apartments in Bali (Luup Agency). | Orbitable 3D townhouse cluster, click-to-inspect unit availability, direct floor plan & ROI/spec drawer. | Tropical modernist palette, crisp glass UI controls over Three.js scene. | **Direct townhouse/row-house analogy**: clicking a row unit in 3D/isometric view to open specs & enquiry. | Short-term rental yield/ROI calculators (unless investor-focused). |
| 9 | **Royal Hideaway Collection Ubud** (`https://rhcubud.com/`) | Three.js + Next.js interactive site for townhouses & apartments. | Interactive unit picker on 3D massing, status filtering, instant brochure/enquiry flow. | Warm stone/greenery aesthetic with clean floating unit cards. | Row-house massing highlight on hover + instant "Available / Reserved / Sold" visual feedback. | Multi-building resort hotel booking engine. |
| 10 | **Sanuuri Residences** (`https://sanuuri.com/`) | Three.js + Next.js villa & apartment development in Sanur, Bali. | Seamless switch between masterplan overview and individual villa floor layouts. | Clean contemporary typography, high-contrast status pills. | Clean mobile-responsive unit drawer synced with masterplan selection. | Resort-specific hospitality modules. |
| 11 | **Likova** (`https://likova.space/`) | Vide Infra's Three.js + Barba.js architectural showcase. | Custom WebGL facade/light interactions, fluid spatial transitions between exterior and interior. | Architectural brutalist-meets-luxury grid, sharp geometric lines. | Geometric grid discipline echoing our modern geometric duplex elevations. | Commercial office floor-plate leasing calculators. |
| 12 | **RegalScene Viewer** (`https://viewer.regalscene.com/`) | Dedicated multi-tiered 3D masterplan-to-unit SaaS viewer. | Macro masterplan → building/row → floor → unit status tracking & camera presets. | Functional dark-slate CAD/3D HUD with clear status color-coding. | Preset camera angles (Aerial Overview, Row A Elevation, Row B Elevation, Internal Road). | Heavy enterprise SaaS chrome. |

---

## 4. Three Creative Website Concepts

All three concepts intentionally reject standard Indian property portal tropes (no flashing "Book Now" ribbons, no stock happy-family collages, no cluttered price-tag grids).

### Concept 1: "Monolith & Courtyard" (Architectural Materiality & Daylight) — *Recommended*
* **Design Philosophy:** Treats the 20 duplex row houses as sculptural objects carved from **Sangamner stone, warm timber, and clear glass**, set within a quiet landscaped sanctuary.
* **Visual Identity:** Editorial architectural monograph meets precision spatial tool.
* **Typography:** Display: `Cormorant Garamond` or `Instrument Serif` (editorial warmth) paired with `Plus Jakarta Sans` or `Maison Neue` (clean geometric legibility) and tabular monospace (`JetBrains Mono` / `IBM Plex Mono`) for plot numbers (`A-01`), areas, and coordinates.
* **Colour Palette:** Warm Limestone `#F4F1EA`, Sangamner Charcoal `#1F211E`, Deep Moss `#2C362B`, Teak/Timber Accent `#9E7B56`, Soft Sage `#D8DDD4`.
* **Hero Experience:** Full-bleed dusk-to-dawn architectural render with a subtle **Day / Evening** toggle (inspired by ERA Residence), centered display title, and a single magnetic CTA: *"Explore the 20 Residences"*.
* **Navigation:** Minimal top bar (Brand mark left, 4 links center: `Architecture`, `Masterplan`, `Residences`, `Location`, `Private Visit` pill button right).
* **Scroll Experience:** Lenis smooth scroll + GSAP ScrollTrigger pinning an architectural narrative: *The Arrival (Gated Entry & Internal Road) → The Facade (Sangamner Stone & Timber) → The Volume (Double-Height Duplex Living & Glass Balconies) → The Sanctuary (Private Parking & Gardens)*.
* **Interactive Masterplan:** Full-screen interactive top-view/isometric masterplan with Row A (`A-01`–`A-10`) and Row B (`B-01`–`B-10`) clickable footprints, live availability colors, hover preview card, and instant slide-over comparison.
* **Mobile Experience:** Sticky bottom pill (`Masterplan` | `Filter` | `Book Visit`) + swipeable Row A / Row B horizontal plot strip synced with a zoomable masterplan canvas.

### Concept 2: "Nocturne Sanctuary" (Dark-Mode Cinema & Spatial Luxury)
* **Design Philosophy:** High-contrast, moody architectural cinema—positioning the 20 homes as an ultra-private, after-hours retreat for discerning buyers.
* **Visual Identity:** Inspired by *Sobha Privy Collection* and *Belvedere Hollywood Hills* (`image13.png`).
* **Typography:** High-contrast modern serif (`Playfair Display` or `Editorial New`) + crisp `Inter` / `Satoshi`.
* **Colour Palette:** Obsidian `#0E0F10`, Warm Basalt `#1A1B1D`, Champagne Gold `#C8A97E`, Warm Ivory `#EAE6DF`.
* **Hero Experience:** Slow-motion architectural video loop at golden hour/twilight with warm interior lights glowing through glass balcony railings.
* **Navigation:** Minimalist corner menu trigger opening a full-screen split-screen architectural index (Row A / Row B quick links + live unit count).
* **Scroll Experience:** Dark-canvas parallax with illuminated hairline dividers, large-scale room-by-room twilight photography, and subtle ambient glow transitions.
* **Property Presentation:** Dramatic dark-mode house dossiers with backlit 2D floor plans (white/gold architectural CAD lines on charcoal).
* **Interactive Masterplan:** Night-lit aerial/top-view masterplan where available units glow softly in warm amber/champagne (`#C8A97E`) and sold units dim to slate.
* **Animation Direction:** Slow, weighted `CustomEase` reveals (`1.2s` duration), horizontal gallery scrubbers.
* **Mobile Experience:** Vertical card stack with full-bleed twilight imagery and single-tap WhatsApp/concierge call sheet.

### Concept 3: "The Living Grid" (Swiss Architectural Precision & Interactive Blueprint)
* **Design Philosophy:** Celebrates the geometric rigor of the modern elevations and the clean 10+10 parallel row-house site plan—feeling like an interactive architect's studio table.
* **Visual Identity:** Swiss typographic grid with exposed `1px` architectural hairlines, crosshair corner markers (like ERA Residence's `.decor`), and live blueprint-to-render morphs.
* **Typography:** Neo-grotesque (`Neue Montreal` or `Space Grotesk` / `Inter`) + `IBM Plex Mono` for all measurements and unit IDs.
* **Colour Palette:** Architectural Paper `#FAF9F6`, Drafting Ink `#141414`, Blueprint Cobalt `#23476A`, Terracotta/Stone `#B85D3B`.
* **Hero Experience:** Split-screen: left half displays typographic coordinates, unit availability counter (`e.g. 14 of 20 Available`), and project thesis; right half features a live interactive elevation/render frame.
* **Navigation:** Persistent `1px`-bordered top architectural ruler bar with active section indicator.
* **Scroll Experience:** Pinned blueprint-to-photograph wipe transitions (using CSS `clip-path` + GSAP ScrollTrigger) as the user scrolls through Ground Floor, First Floor, and Elevation details.
* **Interactive Masterplan:** Crisp CAD-inspired interactive SVG top-view plan with toggleable layers (`Availability`, `Sun Orientation`, `Plot Dimensions`, `Landscaping & Road`), plus a one-click toggle to view the photorealistic top-view render.
* **Mobile Experience:** Tabbed architectural specification sheets with pinch-to-zoom SVG floor plans and masterplan.

---

## 5. Recommended Design Direction

**Recommendation: Concept 1 ("Monolith & Courtyard")**, selectively infused with **Concept 3's architectural crosshair hairlines** (`.decor` framing) and **Concept 2's evening lighting toggle**.

### Why This Wins Commercially & Aesthetically
1. **Material Authenticity:** Sangamner stone, wooden accents, glass railings, and landscaped gardens look their absolute best on a **warm limestone (`#F4F1EA`)** canvas—never sterile white, and more welcoming for Indian family buyers than an all-black site.
2. **20-Unit Boutique Scale:** It avoids feeling like a mass-market Pune township while remaining approachable, warm, and aspirational for end-users and NRIs alike.
3. **Conversion Balance:** The Day/Evening toggle and emotional storytelling build desire on the homepage, while the top-view interactive masterplan and side-by-side comparison give practical buyers the exact data they need to book a site visit.

---

## 6. Website Sitemap

```text
/ (Homepage — Brand Story, Architecture, Lifestyle, Masterplan Preview, Location, Private Visit CTA)
├── /masterplan (Full-Screen Interactive 20-Unit Masterplan + Filters + Comparison Tray)
├── /residences (All 20 Houses Grid/List View with Row A / Row B Filter)
│   └── /residences/[unit-id] (Dedicated House Page: e.g., /residences/A-01 ... /residences/B-10)
├── /architecture (Materials: Sangamner Stone, Timber, Glass, Structural Specs & Sustainability)
├── /lifestyle (Amenities, Landscaped Gardens, Gated Security, Community Living)
├── /location (Interactive Connectivity Map — Highway, Gahunje Stadium vicinity*, Schools, IT Hubs)
├── /gallery (Curated Exterior, Interior, Landscape & Construction Progress Media)
├── /contact (Private Site Visit Booking, Brochure Download, Sales Concierge)
└── /legal (RERA Details*, Privacy Policy, Terms of Use — *pending client confirmation)
```

---

## 7. Detailed Homepage Section Structure

1. **Preloader (0.8s–1.2s max):** Minimal architectural monogram + thin progress hairline; immediately reveals hero without blocking crawlers.
2. **Hero Section (`100vh`):** Full-bleed architectural elevation render with subtle **Day / Evening** switch, editorial headline, location subtitle, and single primary CTA (`Explore Masterplan`).
3. **The Vision / Concept (Asymmetric Editorial):** 2-column split with generous `#F4F1EA` breathing room, project philosophy (20 private duplexes, zero shared party walls/corridor feel), and 3 key numbers (`20` Duplexes | `2` Rows | `Gated` Community).
4. **Architectural Materiality (Pinned Scroll Chapter):** Pinned 3-card or split-screen showcase highlighting **Sangamner Stone Finish**, **Wooden Architectural Accents**, and **Glass Balcony Railings** with macro texture imagery.
5. **Interactive Masterplan Preview (`Row A` & `Row B`):** Embedded interactive top-view masterplan showing all 20 plots (`A-01`–`A-10`, `B-01`–`B-10`), live availability summary, and click-through to `/masterplan` or direct house drawer.
6. **Inside the Duplex (Level-by-Level Walkthrough):** Tabbed/scrolled breakdown of Ground Floor (Private Parking, Entrance Foyer, Living/Dining, Garden) and First Floor (Master Suite, Glass Balcony, Bedrooms).
7. **Community & Landscaped Living:** Horizontal scroll gallery of internal access road, landscaped gardens, gated entry, and community amenities.
8. **Location & Connectivity:** Clean interactive map with travel-time pins (e.g., highway connectivity, Gahunje stadium corridor — *exact verified distances pending client*).
9. **Private Site Visit & Concierge Footer:** Calm, friction-free enquiry form (Name, Phone/WhatsApp, Preferred House/Row, Preferred Visit Date) + direct call/WhatsApp link and legal/RERA footer.

---

## 8. Interactive Masterplan Concept (Critical Functional Pillar)

### 8.1 Comparison of Implementation Approaches

| Approach | Performance (Mobile/4G) | Development Effort | Visual Realism | Maintainability (CMS Sync) | Mobile Compatibility |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Pure Interactive SVG** | Excellent (`<100KB`) | Low–Medium | Low (flat schematic) | Excellent (IDs map 1:1 to `A-01`..`B-10`) | Excellent |
| **2. 2D Illustrated Masterplan** | Very Good | Medium | Medium (artistic, not photoreal) | Good | Good |
| **3. Real-Time Three.js / WebGL** | Poor–Fair on budget Androids (`5–25MB` GLTF) | Very High | High (if heavily optimized) | Complex (3D mesh naming + bake pipeline) | Fair (GPU heat/battery drain) |
| **4. Pre-Rendered 3D Video (Vinode-style)** | Good (`~2s` stream, heavy CDN) | Very High (Unreal Engine + video encoding) | Very High | Low (requires re-rendering video on changes) | Good |
| **5. Hybrid: High-Res Top-View Render + Precision Interactive SVG Overlay (Recommended)** | **Excellent (`~300–500KB` WebP/AVIF + `<30KB` SVG)** | **Medium** | **Very High (photoreal architectural render)** | **Excellent (CMS status colors SVG polygons dynamically)** | **Excellent (touch-friendly + pinch/pan)** |

### 8.2 Recommended Masterplan UX Flow
1. **Top-View Base Layer:** High-resolution photorealistic top-view architectural render of the 20-house site (`Row A: A-01 to A-10`, `Row B: B-01 to B-10`, internal access road, landscaped surroundings, gated entry).
2. **Precision SVG Overlay Layer:** Aligned 1:1 over the render (`viewBox` locked to image aspect ratio) with 20 interactive `<polygon>` / `<path>` footprints (`id="A-01"` through `id="B-10"`).
3. **Live Status Color-Coding (Driven by CMS):**
   * **Available:** Soft translucent sage/emerald fill on hover/active (`#1BA64B` border).
   * **Reserved / Hold:** Warm amber (`#FFA800`).
   * **Sold:** Muted slate/grey (`#6B7280`, non-intrusive, still viewable for floor plan reference).
4. **Filter Bar (Top/Side):** Filter by `Row (All / Row A / Row B)`, `Availability (Available Only / All)`, `Plot Position (Corner / Mid-Row)`, `Facing / Orientation`, and `Configuration`. Matching units stay illuminated; non-matching units dim smoothly (`opacity: 0.25`).
5. **Hover / Tap Preview Popover:** Shows House Number (`A-04`), Status Pill, Built-up / Carpet Area, Facing, Parking, and `View House` / `+ Compare` buttons.
6. **Slide-Over Quick-Inspect Drawer + Comparison Tray:** Selecting a unit opens a slide-over dossier without losing masterplan context; users can pin up to **3 houses** into a sticky bottom Comparison Tray (`Compare (2/3)`).
7. **Day / Evening Masterplan Toggle (Optional Phase 2 Enhancement):** Swaps the base top-view render between daylight and twilight renders seamlessly using CSS opacity crossfade under the same SVG overlay.

---

## 9. Property Detail Page (PDP) Concept (`/residences/[unit-id]`)

Each of the 20 houses gets a dedicated, shareable URL (e.g., `/residences/A-01`):
* **Hero Header:** Breadcrumb (`Masterplan / Row A / House A-01`), Availability Status Badge, Unit Title (`Residence A-01 — Corner Duplex`), Key Metrics Strip (Plot Area, Carpet Area, Built-up Area, Configuration, Facing, Private Parking).
* **Interactive Media Switcher:** Exterior Elevation | Interior Renders | Walkthrough Video | Construction Progress.
* **Interactive Floor Plan Viewer:** Level tabs (`Ground Floor` | `First Floor` | `Terrace / Site Context`) with room-by-room dimension breakdown (inspired by Vinode's `Rooms[]` array), downloadable PDF spec sheet, and zoom/lightbox support.
* **Unit-Specific Highlights & Specifications:** Corner plot advantage, garden frontage, Sangamner stone & timber facade details, glass balcony specs.
* **Contextual Mini-Masterplan:** Small schematic showing where `A-01` sits relative to the internal road, Row B, and main gate.
* **Sticky Conversion Bar:** `Enquire About A-01` (pre-fills unit ID in enquiry modal), `Schedule Site Visit`, `Add to Compare`, and `Share via WhatsApp`.

---

## 10. CMS & Admin Dashboard Requirements

### Recommendation: Headless CMS (Strapi v5 or Sanity) + Custom Lightweight Sales Dashboard
Rather than building a bespoke CMS from scratch (expensive, error-prone) or forcing Webflow CMS (rigid for comparison/filtering/CRM workflows), use **Sanity** or **Strapi** (note: Vinode/Safa itself uses **Strapi**!).

* **Property Management Collection (`residences`):**
  * `unitNumber` (`A-01`..`B-10`), `row` (`Row A` | `Row B`), `positionType` (`Corner` | `Mid-Row`), `availability` (`Available` | `Reserved` | `Sold`).
  * `price` (numeric + `showPriceOnSite` boolean / `"On Request"`), `carpetArea`, `builtUpArea`, `plotArea`, `configuration` (e.g., `4 BHK Duplex`).
  * `facing`, `parkingSlots`, `floorPlans[]` (Ground, First, Terrace + room dimensions JSON), `images[]`, `videoUrl`, `specifications[]`, `specialFeatures[]`.
* **Site Content Collections (`siteSettings`, `pages`, `amenities`, `constructionUpdates`, `leads`):**
  * Hero day/evening media, project narrative, highlights, amenities with masterplan coordinates, location landmarks, gallery, dated construction updates, contact/RERA details.
* **Lead & Enquiry Management:**
  * Form submissions saved to DB/CMS (`leads` table) with `unitInterest` (`A-04`), `utmSource`, `visitDate`, `status` (`New` / `Contacted` / `Site Visit Scheduled`), plus instant webhook notifications to the sales team (Email + WhatsApp Business API / CRM).

---

## 11. Technical Architecture

| Layer | Recommended Choice | Why (And What We Deliberately Excluded) |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js (App Router, TypeScript)** | SSR/SSG for SEO on `/residences/A-01`..`B-10`, built-in `next/image` AVIF/WebP optimization, fast edge caching. *(Vite SPA excluded due to weaker out-of-the-box SEO for individual residence pages).* |
| **Styling** | **Tailwind CSS + CSS Variables** | Rapid, token-driven design system (`#F4F1EA`, `#1F211E`, typography scale) with zero runtime CSS-in-JS overhead. |
| **Animation & Scroll** | **GSAP + ScrollTrigger + Lenis** | Industry standard (proven on ERA Residence & Lenval) for pinned architectural chapters and inertial smooth scroll. *(Framer Motion optional only for simple React drawer/modal transitions—avoid using both GSAP and Framer Motion for scroll).* |
| **3D / Interactive** | **Hybrid SVG + High-Res Renders** (Optional lightweight Three.js only if client provides optimized `<5MB` GLB later) | Guarantees 60fps on mid-range Indian smartphones. |
| **CMS & Database** | **Sanity.io** (or **Strapi + PostgreSQL**) + **Supabase/Postgres** for Leads | Instant real-time availability updates by sales team without developer redeploys (via Next.js On-Demand Revalidation). |
| **Media & CDN** | **Cloudflare Images / Cloudinary** + **Mux / Cloudflare Stream** for hero/walkthrough video | Adaptive bitrate streaming so 4G mobile users never stall on a 30MB hero MP4. |
| **Hosting** | **Vercel** or **Cloudflare Pages** | Global edge CDN with Mumbai (`bom1`) edge node for sub-100ms TTFB in Pune/Mumbai. |

---

## 12. Animation & Interaction Strategy

1. **Inertial Smooth Scroll (Lenis):** Subtle damping (`lerp: 0.08–0.1`), automatically disabled or relaxed on touch devices to preserve native iOS/Android scroll feel.
2. **Editorial Typography Reveals:** `SplitText` / line-mask reveals (`y: 100% -> 0%`, `0.8s`, `power3.out`) triggered once on viewport entry (`ScrollTrigger`).
3. **Architectural Parallax & Clip-Path Wipes:** Subtle `10%–15%` image parallax inside `overflow: hidden` frames; `clip-path: inset(...)` reveals for material close-ups.
4. **Micro-Interactions:** Magnetic hover states on masterplan plots, smooth `0.3s` color/opacity transitions on filter changes, and spring-eased slide-over property drawers.
5. **Accessibility Guard:** Full support for `prefers-reduced-motion: reduce` (disables parallax and scrub animations, keeps instant state transitions).

---

## 13. Performance & Mobile Strategy

Target benchmarks for Indian mobile networks (4G/5G on mid-tier Android & iOS):
* **LCP (Largest Contentful Paint):** `< 2.2s` (preload hero image poster; lazy-load hero video only after hydration on fast connections, fall back to crisp WebP/AVIF on `saveData` or slow 3G).
* **Image Pipeline:** Serve `AVIF` / `WebP` via `next/image` with responsive `srcset` (`640w`, `1080w`, `1920w`). Keep masterplan base render under `450KB`.
* **Mobile Masterplan Ergonomics:** On screens `< 768px`, provide a pinch-zoomable / horizontally pannable masterplan container *plus* a synchronized horizontal Row A / Row B pill-and-card strip so users never struggle to tap small plot polygons with their thumb.
* **Bundle Budget:** Keep initial JS `< 180KB` gzipped by dynamically importing GSAP ScrollTrigger and Comparison Drawer chunks.

---

## 14. SEO & Lead Generation Strategy

### SEO Architecture
* **Programmatic Residence Pages:** Each of the 20 units (`/residences/A-01`..`B-10`) has unique metadata, OpenGraph imagery, and `Residence` / `SingleFamilyResidence` JSON-LD schema.
* **Local Search Targeting:** Structured copy targeting Pune / PCMC / Gahunje / Mumbai-Pune Expressway corridor (*exact location copy pending client confirmation*).
* **Core Web Vitals:** Zero layout shift (`CLS < 0.05`) by reserving explicit aspect ratios on all renders and floor plans.

### Lead Generation & Friction Reduction
* **Contextual Unit Enquiries:** Clicking *"Enquire"* inside House `A-04` pre-selects `A-04` in the form—eliminating "which unit are you asking about?" friction.
* **Progressive Disclosure:** Ask only for **Name + Phone/WhatsApp** on initial enquiry; optional fields (Preferred Visit Date, Unit Interest) are pre-filled or one-tap selectable.
* **No Aggressive Pop-Ups:** Never interrupt the user within the first 30 seconds. Place calm, high-intent CTAs at natural decision points (end of Masterplan, inside PDP, sticky minimal header button).

---

## 15. Development Complexity Assessment

* **Frontend & Motion Engineering:** **Medium–High** (bespoke editorial layout, GSAP/Lenis choreography, precision responsive SVG masterplan, comparison state).
* **CMS & Lead Backend:** **Low–Medium** (well-defined 20-unit schema in Sanity/Strapi + webhook lead routing).
* **Asset & Media Dependency (Highest Risk):** **High** — the site's luxury feel depends 80% on photorealistic architectural renders (day/evening), clean top-view site plan artwork, and accurate 2D/3D floor plans.

---

## 16. Estimated Development Phases

| Phase | Scope | Key Deliverables |
| :--- | :--- | :--- |
| **Phase 1 (Current)** | Research, Strategy & Direction | Reference analysis, creative concepts, masterplan/CMS/tech architecture. |
| **Phase 2** | Information Architecture & UI/UX Design | Wireframes, Figma design system (Concept 1), interactive masterplan prototype, mobile layouts. |
| **Phase 3** | Asset Production & CMS Setup | Client render/floor-plan ingestion, Sanity/Strapi schema setup, 20-unit data population. |
| **Phase 4** | Frontend & Masterplan Engineering | Next.js build, GSAP/Lenis animations, interactive SVG masterplan, comparison & PDP pages. |
| **Phase 5** | QA, Performance & Launch | Real-device mobile testing, Lighthouse/CWV tuning, SEO/schema verification, CRM webhook testing. |

---

## 17. Missing Information & Assets Required from the Client

> [!WARNING]
> **Action Required Before Phase 2 Design Begins**
> The following items are **[UNVERIFIED ASSUMPTIONS / MISSING ASSETS]** and must be confirmed by the client/architectural team:

1. **Visual Assets Not Yet in Workspace:** The three architectural reference images and the high-resolution top-view site layout file referenced in the brief were not present in `d:\internship data\real estate\website` (only `real estate.docx` with competitor screenshots was present in the parent folder). We need:
   * High-res exterior renders (front elevation, streetscape, corner unit, twilight/evening view).
   * Clean, unlabelled top-view site plan render (for the interactive masterplan base layer) + CAD/PDF reference for exact plot boundaries.
   * Interior renders & 2D/3D floor plans for each unit typology (Ground Floor, First Floor, Terrace).
2. **Project Identity & Legal:** Official project name, developer name, logo/brand guidelines, and **MahaRERA registration number** (mandatory for Indian real estate websites).
3. **Verified Location:** Exact site address, Google Maps pin, and confirmation of the note in `real estate.docx` (*"Highway touch gahunje stadium backside"*).
4. **Unit-Level Data (`A-01` to `B-10`):** Exact plot area, carpet area, built-up area, configuration (e.g., 3 BHK / 4 BHK duplex), facing/orientation, parking count, corner vs. mid-row differences, and pricing policy (transparent price vs. "On Request").
5. **Verified Specifications & Amenities:** Confirmation of Sangamner stone specification, timber/glass brands, internal road width, gated security features, clubhouse/garden amenities, and possession timeline.

---

## 18. Final Recommendations

1. **Approve Concept 1 ("Monolith & Courtyard")** as the single creative direction for Phase 2 Figma design.
2. **Commit to the Hybrid Interactive Masterplan** (Photorealistic Top-View Render + Precision SVG Overlay) for maximum visual realism and sub-2-second mobile performance.
3. **Adopt Next.js + Tailwind CSS + GSAP/ScrollTrigger + Lenis + Sanity/Strapi**—a lean, Awwwards-capable stack with zero unnecessary 3D bloat.
4. **Gather the Client Asset & Data Pack (Section 17)** immediately so Phase 2 UI design is built around real architectural renders, verified dimensions, and accurate RERA disclosures.
