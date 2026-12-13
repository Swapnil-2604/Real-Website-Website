# PHASE 8 — ISSUE 01 ACCEPTANCE REPORT
## Preloader and Hero Opening

---

## 1. Confirmed Root Causes (Pre-Edit)

- **(a) Underlying Content Bleed (`HeroSection.tsx`):** `heroTitleGroupRef` (`z-30` inside the title stage) sat above `archPortalRef` (`z-10`), capping its child `portalOutRef` (`z-40`) beneath `heroTitleGroupRef` and allowing `MONOLITH & Courtyard` to bleed through `portalOutRef` (`cur_005.png`). Additionally, `portalOutRef` lacked `autoAlpha: 0` (`visibility: hidden`) prior to `0.76`.
- **(b) Abrupt Arch Emergence (`HeroSection.tsx`):** `archPortalRef` initialized at center-collapsed `inset(48% 49% 48% 49% round 999px 999px 0px 0px)` and jumped to `inset(32% 36% 12% 36%)` at `0.14` rather than emerging smoothly from the bottom-center.

---

## 2. Exact Changes & Tunable Constants

- **Files Modified:** `prototype/src/components/HeroSection.tsx` (`Preloader.tsx` left 100% untouched).
- **Tunable Constants Exposed (`HeroSection.tsx`):**
  - `HERO_END = '+=190%'`
  - `ARCH_INITIAL_CLIP = 'inset(88% 43% 0% 43% round 999px 999px 0 0)'`
  - `ARCH_FINAL_CLIP = 'inset(0% 0% 0% 0% round 0px)'`
  - `PORTAL_REVEAL_AT = 0.76`
- **Stacking & Visibility Fixes:**
  - Lowered the title stage to `z-10` and raised `archPortalRef` to `z-20`.
  - Switched title group, scroll cue, and flanking labels to `autoAlpha: 0` (`0.00` → `0.16–0.18`).
  - Set `portalOutRef` to `autoAlpha: 0` (`visibility: hidden`) until `PORTAL_REVEAL_AT` (`0.76`).
  - Animated `archPortalRef` from `ARCH_INITIAL_CLIP` (`0.06`) to `ARCH_FINAL_CLIP` (`0.44`).

---

## 3. Verification Results (`verify_p8_i1.mjs` & Build)

- **TypeScript & Production Build:** `npx tsc --noEmit; npm run build` exited `0` (`548ms`, `142.25 kB` JS gzipped).
- **Console / Page Errors:** `0` console errors, `0` page errors.
- **Initial Portal State (`0%`):** `portalVis: "hidden"`, `portalOp: "0"`.
- **Wheel Scroll Tests (`page.mouse.wheel()` + `recordVideo`):**
  - Normal scroll: `i1_00_opening.png` → `i1_arch_emergence.png` (smooth bottom-center arch) → `i1_portal_reveal.png` (zero bleed-through).
  - Reverse scroll: `reverseRestoredY: 0` (`i1_reverse_restored.png` matches `0%` stage).
  - Rapid scroll stress: `rapidBackY: 49`, zero stuck pins or blank frames.
  - Before/After recordings: `p8_issue01_before.webm`, `p8_issue01_after.webm`.
- **5-Viewport Matrix (`overflow: false`, `heroVisible: true`):** `1440×900`, `1024×768`, `768×1024`, `390×844`, `360×800`.

---

## 4. Remaining Defects (Addressed in Subsequent Issues)

- **Issue 02:** Hero dwell runway (`HERO_END = '+=190%'`) still needs rebalancing to `+=240%`.
- **Issue 03:** Curved `#1B1D1A` SVG wave at the top of `#storytelling` remains visible at the Hero-to-Storytelling seam (`i1_portal_reveal.png`).
