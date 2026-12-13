# PHASE 8 — ISSUE 01 ACCEPTANCE REPORT
## Preloader and Hero Opening (`phase8-item1: preloader + hero opening`)

**Reference Variant Supported:** Scroll-driven arch emergence (`4B`) — `ref_frames/ref_001.png`–`ref_015.png` remain on the static full-screen title stage until scrolling begins (`ref_016.png`+).

---

## 1. Confirmed Root Causes (Pre-Edit)

- **Defect A — Bleed-Through / Flash (`HeroSection.tsx`):**
  1. `portalOutRef` (lines 386–390 before edit) lacked inline `clipPath` and `visibility: 'hidden'`, allowing `#F3EFE7` Travertine (`Crafted in Stone, Teak & Light`) to flash before GSAP initialized.
  2. `heroTitleGroupRef` stage sat at `z-30` above `archPortalRef` (`z-10`), capping `portalOutRef` (`z-40`) beneath `heroTitleGroupRef` and allowing `MONOLITH & Courtyard` to bleed through.
  3. While `Preloader.tsx` (lines 47–51) faded `opacity` (`0`), `HeroSection`'s title stage was already `opacity: 1` underneath (`handoff_1440x900_150ms.png` pre-fix).
- **Defect B — Abrupt Arch Emergence (`HeroSection.tsx`):**
  - `archPortalRef` initialized at center-collapsed `inset(48% 49% 48% 49% round 999px 999px 0px 0px)` and jumped to `inset(32% 36% 12% 36%)` at `0.14` (`opacity` `0.06s`), rather than rising smoothly from bottom-center (`inset(88% 43% 0% 43% round 999px 999px 0 0)`) in chapter `0.00–0.20`.

---

## 2. Exact Changes & Named Constants

- **File Modified:** `prototype/src/components/HeroSection.tsx` only (`Preloader.tsx`, `motionTokens.ts`, and `ArchitectureSection.tsx` untouched).
- **Named Constants Exposed (`HeroSection.tsx` lines 9–20):**
  - `HERO_END = '+=190%'`
  - `ARCH_START = 0.0`
  - `ARCH_END = 0.2`
  - `ARCH_INITIAL_CLIP = 'inset(88% 43% 0% 43% round 999px 999px 0 0)'`
  - `ARCH_FINAL_CLIP = 'inset(0% 0% 0% 0% round 0px)'`
  - `ARCH_EASE = 'power2.inOut'`
  - `HERO_IMAGE_INITIAL_SCALE = 1.14`
  - `HERO_IMAGE_SETTLED_SCALE = 1.03`
  - `PORTAL_REVEAL_AT = 0.76`
  - `PORTAL_INITIAL_CLIP = 'circle(0% at 50% 108%)'`
  - `PORTAL_FINAL_CLIP = 'circle(135% at 50% 50%)'`
- **Implementation Highlights:**
  - Added inline `style={{ clipPath: PORTAL_INITIAL_CLIP, visibility: 'hidden' }}` on `portalOutRef` and inline `ARCH_INITIAL_CLIP` + `visibility: 'hidden', opacity: 0` on `archPortalRef` for desktop non-reduced-motion.
  - Added `ready` visibility guard (`ready ? 'opacity-100 visible' : 'opacity-0 invisible'`) on the Hero title stage so nothing shows through `Preloader.tsx` during handoff.
  - Moved title stage to `z-10` and `archPortalRef` to `z-20`; animated `archPortalRef` (`0.00` → `0.20`, `ARCH_EASE`) and `heroMediaRef` (`scale: 1.14` → `1.03`).
  - Reduced-motion (`prefers-reduced-motion: reduce`) bypasses pinning/arch collapse and renders the full-bleed Hero immediately.

---

## 3. Protected Files Verification (`git diff --stat`)

`git diff --stat 6746594 -- prototype/src/` confirms **only** `prototype/src/components/HeroSection.tsx` changed (`Preloader.tsx`, `motionTokens.ts`, and `ArchitectureSection.tsx` have `0` changes).

---

## 4. Test Results (`phase8_issue01/test_issue01.mjs`)

- **TypeScript & Build:** `npx tsc --noEmit; npm run build` exited `0` (`458ms`, `142.39 kB` JS gzipped).
- **Console / Page Errors:** `0` console errors, `0` page errors.
- **Reduced Motion (`1440×900`):** `reducedHeroVisible: true`, `reducedArchOp: "1"` (`after_1440x900_reduced_motion.png`).
- **Preloader-to-Hero Handoff Frames (`1440×900`):** `handoff_1440x900_150ms.png`, `500ms`, `1000ms`, `1500ms`, `2300ms` — zero Travertine, white, or heading flash.

| Viewport | Overflow | Reverse Scroll (`reverseY`) | Rapid Scroll (`rapidY`) | Refresh Top / Mid | Interactions | Video |
|---|---|---|---|---|---|---|
| `1440×900` | `false` | `0` (PASS) | `1` (PASS) | `true` / `true` | `true` (By Evening + Masterplan) | `after_1440x900.webm` |
| `1024×768` | `false` | `0` (PASS) | `33` (PASS) | `true` / `true` | `true` | `after_1024x768.webm` |
| `768×1024` | `false` | `0` (PASS) | `0` (PASS) | `true` / `true` | `true` (Mobile Nav) | `after_768x1024.webm` |
| `390×844` | `false` | `0` (PASS) | `0` (PASS) | `true` / `true` | `true` (Mobile Nav) | `after_390x844.webm` |
| `360×800` | `false` | `0` (PASS) | `0` (PASS) | `true` / `true` | `true` (Mobile Nav) | `after_360x800.webm` |

- **Before Artifacts:** `phase8_issue01/before/` (`before_*_hero.png`, `before_*_arch_part1.png`, `p8_issue01_before.webm`)
- **After Artifacts:** `phase8_issue01/after/` (`after_*_hero_00.png`, `after_*_arch.png`, `handoff_*.png`, `after_*.webm`)

---

## 5. Remaining Defects (Outside Issue 01 Scope)

- **Issue 02:** Hero dwell runway (`HERO_END = '+=190%'`) still needs rebalancing to `+=240%`.
- **Issue 03:** Curved `#1B1D1A` SVG wave at the top of `#storytelling` remains visible at the Hero exit seam.
