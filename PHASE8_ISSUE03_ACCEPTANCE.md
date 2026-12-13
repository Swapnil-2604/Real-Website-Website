# PHASE 8 — ISSUE 03 ACCEPTANCE REPORT: HERO EXIT SEAM

**Project:** Monolith & Courtyard  
**Branch:** `phase8-era-fidelity`  
**Baseline Commit:** `ccb8290`  
**Scope:** Issue 03 only — transition seam between `HeroSection.tsx` (`#hero`) and `ProjectIntroSection.tsx` (`#storytelling`).

---

## 1. Confirmed Root Cause (Baseline `ccb8290`)

1. **Primary Cause — `#1B1D1A` Curved SVG Wave Collision (`prototype/src/components/ProjectIntroSection.tsx`):**
   - Lines 67–71 rendered a full-width dark curved `<svg>` wave (`fill-[#1B1D1A]`, `h-8 md:h-14`, `-translate-y-[1px]`) at the top edge of `#storytelling` (`bg-[#E8E3D9]`, `-mt-px`).
   - Originally authored when `#hero` ended on a dark `#1B1D1A` surface, it collided with `#hero`'s desktop outgoing `#F3EFE7` Travertine portal (`portalOutRef`), producing a visible dark `#1B1D1A` curved band across the seam (`1440x900_p98.png`: `40.06%` dark pixels; `1440x900_story_1.png`: `30.77%` dark pixels; `1440x900` DPR `1.25` `p100`: `36.59%` dark pixels).
2. **Secondary Cause — `portalOutRef` Nested Inside `archPortalRef` (`prototype/src/components/HeroSection.tsx`):**
   - `portalOutRef` was nested inside `archPortalRef` (`inset-0`, animated with `scale: 0.96 -> 1` and `will-change-[clip-path,transform,opacity]`), which could leave a `1px` dark `#1B1D1A` bottom hairline at `y = vh - 1` while `#hero` was pinned (`1440x900` DPR `1` `p98` / `1024x768` `p92`–`p98`).

---

## 2. Exact Changes Made

- **`prototype/src/components/ProjectIntroSection.tsx`:**
  - Changed `#storytelling` top overlap from `-mt-px` to `-mt-[2px]` to prevent subpixel gaps across fractional DPRs (`1`, `1.25`, `1.5`, `2`).
  - Scoped the `#1B1D1A` curved SVG wave to `lg:hidden` (preserving it on `< 1024px` mobile/tablet where `#hero` ends on the dark architectural photo).
  - Added a `hidden lg:block` top gradient blend (`h-20 bg-gradient-to-b from-[#F3EFE7] to-transparent`) so desktop `#hero` (`portalOutRef`, `#F3EFE7` Travertine) hands off seamlessly into `#storytelling` (`#E8E3D9` Drafting).
- **`prototype/src/components/HeroSection.tsx`:**
  - Moved `portalOutRef` out of `archPortalRef` to be a direct child of `#hero` with `-inset-[2px]` (`z-40`), eliminating any `1px` bottom-edge `#1B1D1A` hairline while pinned.

### Protected Files Verification (`git diff --stat ccb8290 -- prototype/src/`)
```text
 prototype/src/components/HeroSection.tsx         | 33 ++++++++++++------------
 prototype/src/components/ProjectIntroSection.tsx | 12 ++++++---
 2 files changed, 26 insertions(+), 19 deletions(-)
```
`Preloader.tsx`, `src/motion/motionTokens.ts`, and `ArchitectureSection.tsx` remain **untouched**.

---

## 3. Build & TypeScript Verification

- `npx tsc --noEmit` — **Passed** (exit code `0`)
- `npm run build` (`tsc -b && vite build`) — **Passed** (`dist/` built in `487ms`, zero errors)

---

## 4. Before vs. After Pixel-Sampling Results (`phase8_issue03/measure_seam.mjs`)

Measurements scanned the seam band (`[vh - 60, vh - 1]` while pinned; `[storyTop - 40, storyTop + 55]` as `#storytelling` enters) across `x = 14%..86%` for dark gap pixels (`R,G,B <= 40`) and white flash pixels (`R,G,B >= 250`).

### Desktop `1440×900` (DPR `1`, `1.25`, `1.5`, `2`)

| Viewport / DPR | Step | Before Dark % | After Dark % | After White % |
|---|---|---|---|---|
| `1440×900` DPR 1 | `p92` | `0%` | `0%` | `0%` |
| `1440×900` DPR 1 | `p98` | `40.06%` | `0%` | `0%` |
| `1440×900` DPR 1 | `p100` | `0%` | `0%` | `0%` |
| `1440×900` DPR 1 | `story_1` | `30.77%` | `0%` | `0%` |
| `1440×900` DPR 1 | `story_2` | `30.77%` | `0%` | `0%` |
| `1440×900` DPR 1 | `reverse_p92` | `0%` | `0%` | `0%` |
| `1440×900` DPR 1.25 | `p92` / `p98` / `p100` / `story_1` / `story_2` | `36.59%` at `p100` | `0%` at all 5 steps | `0%` |
| `1440×900` DPR 1.5 | `p98` / `story_1` / `story_2` / `reverse_p92` | — | `0%` at all 4 steps | `0%` |
| `1440×900` DPR 2 | `p92` / `p98` / `p100` / `story_1` / `story_2` / `reverse_p92` | — | `0%` at all 6 steps | `0%` |

- **Console Errors:** `0` across all 8 viewport/DPR runs (`1440×900` DPR `1/1.25/1.5/2`, `1024×768`, `768×1024`, `390×844`, `360×800`).
- **Horizontal Overflow (`overflowX`):** `false` across all 8 runs.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Visually verified in `phase8_issue03/after/reduced_motion_seam.png` — clean static handoff from `#hero` to `#storytelling` with zero dark gap.
- **Artifacts Saved:**
  - `phase8_issue03/before/` (`metrics.json`, `before_1440x900.webm`, `before_390x844.webm`, step PNGs)
  - `phase8_issue03/after/` (`metrics.json`, `after_1440x900.webm`, `after_390x844.webm`, `reduced_motion_seam.png`, step PNGs)
