# PHASE 8 — ISSUE 02 ACCEPTANCE REPORT
## Hero Dwell and Editorial Card (`phase8-item2: hero dwell + editorial card`)

---

## 1. Confirmed Pre-Edit Findings (from `8cb1b98`)

- **Pinned ScrollTrigger Config (`HeroSection.tsx` lines 62–70):** `trigger: sectionRef.current`, `start: 'top top'`, `end: HERO_END` (`'+=190%'`), `pin: true`, `scrub: 1.1`, `anticipatePin: 1`.
- **Pre-Edit Chapter Timing:** Arch expansion ended at `0.20`; image glide ran `0.20–0.74`; editorial card & CTA entered at `0.46` and exited at `0.68`; `PORTAL_REVEAL_AT` fired at `0.76`.
- **Existing Elements & Refs:** `heroMediaRef` (`HeroSection.tsx` line 235), `floatingCardRef` (line 391), `actionPillRef` (line 409).
- **Why Dwell Felt Rushed:** `+=190%` pin distance gave insufficient wheel-scroll runway across `0.20–0.76`, and `heroMediaRef` lacked `-inset-y-[6%]` vertical overscan for edge-free `yPercent: -3` → `4` gliding.

---

## 2. Exact Changes & Named Constants

- **File Modified:** `prototype/src/components/HeroSection.tsx` only (`Preloader.tsx`, `motionTokens.ts`, and `ArchitectureSection.tsx` untouched — verified via `git diff --stat 8cb1b98`).
- **Final Named Constants (`HeroSection.tsx`):**
  - `HERO_SCROLL_LENGTH = '+=240%'` *(tested cleanly with wheel scroll; provides generous dwell without excessive scroll distance)*
  - `ARCH_START = 0.0`, `ARCH_END = 0.16`, `ARCH_EASE = 'power2.inOut'`
  - `HERO_IMAGE_INITIAL_SCALE = 1.14`, `HERO_IMAGE_SETTLED_SCALE = 1.03`
  - `GLIDE_START = 0.34`, `GLIDE_END = 0.7`, `GLIDE_INITIAL_Y = -3`, `GLIDE_FINAL_Y = 4`, `GLIDE_FINAL_SCALE = 1.0`
  - `CARD_ENTER_AT = 0.38`, `CTA_ENTER_AT = 0.44`, `DWELL_EXIT_AT = 0.7`, `HOLD_END = 0.76`, `PORTAL_REVEAL_AT = 0.76`
- **Key Improvements:**
  - Added `-inset-y-[6%]` vertical overscan on `heroMediaRef` so `yPercent: -3` → `4` never exposes edges at `scale: 1.0`.
  - Directional reveal on `floatingCardRef` (`x: -28, y: 10, autoAlpha: 0` → `0, 0, 1`) and staggered `actionPillRef` (`y: 24, scale: 0.96, autoAlpha: 0` → `0, 1, 1`, `min-h-[44px] min-w-[44px]`, Lenis scroll via `onExploreMasterplan`, unfocusable when hidden).
  - Widened hold exit band (`DWELL_EXIT_AT = 0.70` → `HOLD_END = 0.76`) and used `h-[100svh]` for mobile URL-bar stability.
  - Under `prefers-reduced-motion: reduce`, `floatingCardRef` and `actionPillRef` render visible and static (`rmCardVisible: true`, `rmCtaVisible: true`).

---

## 3. Test Results (`phase8_issue02/test_issue02.mjs` & Build)

- **TypeScript & Build:** `npx tsc --noEmit; npm run build` exited `0` (`702ms`, `142.59 kB` JS gzipped).
- **Console / Page Errors:** `0` console errors, `0` page errors.
- **Desktop (`1440×900`) Progress & Interactions:**
  - `ctaHiddenAt0: true` (unfocusable at `0.00`).
  - Progress captures: `p0.00`, `p0.27`, `p0.44`, `p0.61`, `p0.79`, `p0.80`, `p0.93`, `p1.00`.
  - `midRefreshCardVisible: true` (refresh mid-hero).
  - `masterplanInView: true` (keyboard `Enter` on `hero-cta-pill` scrolled via Lenis to `#masterplan`).
  - `rmCardVisible: true`, `rmCtaVisible: true` (`after_1440x900_reduced_motion.png`).
- **5-Viewport Matrix (`overflow: false`, `navOrCtaOk: true`):** `1440×900`, `1024×768`, `768×1024`, `390×844`, `360×800`.
- **Before / After Artifacts:** `phase8_issue02/before/` and `phase8_issue02/after/` (`after_*.webm`, `after_1440x900_p*.png`).

---

## 4. Known Limitations (Addressed in Issue 03)

- The curved `#1B1D1A` SVG wave at the top of `#storytelling` (`ProjectIntroSection.tsx`) remains for Issue 03 (Hero Exit Seam).
