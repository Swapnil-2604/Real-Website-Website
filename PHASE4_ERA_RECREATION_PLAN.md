# Phase 4 — ERA Residence Reference Analysis, Asset Inventory & Visual Mapping

## 1. Live ERA Residence Section-by-Section Analysis (`https://www.era-residence.com/`)
Observed at `1440×900` (`totalHeight: 21,677px`, `14` sections):

| # | ERA Section | Background | Height | Key Visual & Motion Mechanics |
|---|---|---|---|---|
| 0 | `#hero` | `#340c24` (Dark) | `5220px` (pinned) | Centered stacked serif title (`ERA RESIDENCE`) flanked by wide-tracked side labels; bottom-center architectural **arch** (`rounded-t-full`) expands on scroll to reveal full-bleed property photography. |
| 1–3 | `arch` + `Real-Life Location` | `#b5cedb` (Light Accent) | `720–1080px` | Expanding arch transition; oversized condensed uppercase heading; centered floating architectural frame with `< 1 — 2 >` scrub indicator; `DESIGNED AS A COMMUNITY, NOT A COMPLEX` statement. |
| 4 | `The concept` | `#f3f3ec` (Paper) | `900px` | Centered uppercase condensed thesis statement + small top label + centered concise paragraph + emblem. |
| 5 | `New Golden Mile` | `#340c24` (Dark) | `1260px` | Oversized display headline + horizontal node/distance schematic track at bottom (`[PROJECT LOCATION]` placeholders for us). |
| 6–7 | `Ground floor + basement` | `#b5cedb` (Light Accent) | `900px` + `857px` | Centered architectural frame + oversized condensed headline + typographic residence overview. |
| 8 | `Gated community` | `#340c24` (Dark) | `900px` | Dark contrast band with centered/asymmetric lifestyle statement. |
| 9 | `The space to` (`arch`) | `#f3f3ec` (Paper) | `2982px` | Giant **expanding circular/arched mask** revealing light canvas + monumental `THE SPACE TO LIVE IN` + overlapping architectural frames. |
| 10–11 | `Architecture` | `#f3f3ec` (Paper) | `3379px` + `1501px` | Side-by-side vertically-offset large diptych frames (`era_ref_08.png`) + full-bleed architectural exterior with overlaid uppercase statement & circular CTA (`era_ref_09.png`). |
| 12 | `Perfect sea views` | `#340c24` (Dark) | `1579px` | Dark contrast gallery/highlights band. |
| 13 | `Sales Office` / Footer | `#340c24` (Dark) | `900px` | Monumental closing brand experience, phone/concierge, enquiry & footer. |

### Persistent Chrome Observed on ERA
- **Top-Left:** Rotating circular emblem around central monogram.
- **Left Edge:** Vertical hairline scroll-progress indicator (`00`–`100`) + `SCROLL ↓`.
- **Top-Right:** Compact stacked `SELECT A RESIDENCE` (underlined), `ENQUIRE`, `MENU`.

---

## 2. Project Asset Inventory (`prototype/public/images/`)

| Filename | Dimensions | Aspect Ratio | Subject | Intended Phase 4 Section | Suitability |
|---|---|---|---|---|---|
| `hero-day.jpg` | `1344×756` | `1.78` (16:9) | Contemporary duplex exterior in morning daylight | Section 01 Hero (By Day) & Section 04 Architecture | High (Prototype Concept) |
| `hero-evening.jpg` | `1344×756` | `1.78` (16:9) | Contemporary duplex exterior at twilight | Section 01 Hero (By Evening) & Section 09 Enquiry | High (Prototype Concept) |
| `interior-living.jpg` | `1152×864` | `1.33` (4:3) | Double-height living room & courtyard doors | Section 02 Storytelling & Section 06 Living Spaces | High (Prototype Concept) |
| `arch-stone-timber.jpg` | `1344×756` | `1.78` (16:9) | Stone cladding, timber louvers & glass balcony | Section 04 Architecture & Section 08 Gallery | High (Prototype Concept) |
| `arch-streetscape.jpg` | `1344×756` | `1.78` (16:9) | Internal access avenue & Row A/B streetscape | Section 03 Community & Section 07 Three Reasons | High (Prototype Concept) |
| `residences-elevation.jpg` | `864×1152` | `0.75` (3:4) | Tall portrait corner elevation with timber soffits | Section 04 Architecture Diptych & Section 08 Gallery | High (Prototype Concept) |
| `exhibition-courtyard.jpg` | `864×1152` | `0.75` (3:4) | Tall portrait courtyard garden & travertine | Section 04 Architecture Diptych & Section 07 Three Reasons | High (Prototype Concept) |
| `amenity-gate.jpg` | `1344×756` | `1.78` (16:9) | Gated entrance pavilion in stone & timber | Section 03 Community | High (Prototype Concept) |
| `amenity-garden.jpg` | `1344×756` | `1.78` (16:9) | Landscaped perimeter walking path | Section 05 Location Panorama | High (Prototype Concept) |
| `masterplan-topview.jpg` | `1344×756` | `1.78` (16:9) | Orthogonal 20-house Row A/B top-view render | Section 06 Residence Discovery (Masterplan) | High (Prototype Concept) |

---

## 3. ERA-to-Monolith & Courtyard Visual Mapping

| Monolith & Courtyard Section | ERA Visual Pattern Recreated | Palette Mapping |
|---|---|---|
| **Persistent Chrome** | Rotating top-left emblem + left vertical scroll-progress `%` ruler + top-right stacked `SELECT A RESIDENCE / ENQUIRE / MENU` | Adaptive Light (`#1B1D1A` on `#F3EFE7`/`#E8E3D9`) & Dark (`#F3EFE7` on `#1B1D1A`) |
| **01. Cinematic Hero** | Dark Basalt `#1B1D1A` opening with centered stacked title flanked by `ROW A` / `ROW B`; scroll-driven **expanding architectural arch** unveiling full-bleed hero render (`By Day` / `By Evening`) | `#1B1D1A` → Full-bleed Hero |
| **02. Architectural Storytelling** | Rising **curved arch** into `#E8E3D9` Drafting + oversized condensed thesis + centered floating architectural frame with `01 — 02` scrub | `#E8E3D9` Drafting |
| **03. Community Experience** | `#F3EFE7` Travertine centered monumental statement (*"DESIGNED AS A COMMUNITY, NOT JUST A COLLECTION OF HOMES."*) + overlapping courtyard/streetscape imagery | `#F3EFE7` Travertine |
| **04. Architecture** | Rising **circular mask** into `#F3EFE7` + side-by-side vertically-offset `3:4` diptych (`residences-elevation.jpg` + `exhibition-courtyard.jpg`) + full-bleed exterior with overlaid uppercase statement & circular `ENQUIRE` target | `#1B1D1A` → `#F3EFE7` → Full-bleed |
| **05. Real-Life Location** | `#1B1D1A` Basalt band with oversized condensed `[PROJECT LOCATION]` heading + ERA-style horizontal schematic node track (strictly placeholder `[TBD]`, zero invented distances) | `#1B1D1A` Basalt |
| **06. Residence Discovery** | `#E8E3D9` Drafting + `#F3EFE7` Travertine: 20-duplex Interactive Masterplan (`A-01`–`B-10`), Row/Status/Position filters, `PropertyDetailDrawer`, `ComparisonModal`, and `FloorPlanExplorer` | `#E8E3D9` / `#F3EFE7` |
| **07. Three Reasons** | `01 — PRIVATE RESIDENCES`, `02 — CONTEMPORARY ARCHITECTURE`, `03 — LANDSCAPED LIVING` with oversized editorial numerals & layered imagery | `#F3EFE7` Travertine |
| **08. Gallery** | Unobstructed asymmetric gallery with captions beneath + Lightbox | `#E8E3D9` Drafting |
| **09. Enquiry** | Minimal consultation experience with Name, Phone, Email, Residence Preference, and Enquiry Message | `#1B1D1A` Basalt |
| **10. Final Brand Experience** | Monumental closing `MONOLITH & COURTYARD` identity, contact details, and back-to-top | `#1B1D1A` Basalt |
