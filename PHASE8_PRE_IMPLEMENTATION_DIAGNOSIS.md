# PHASE 8 — PRE-IMPLEMENTATION DIAGNOSIS
## Monolith & Courtyard | ERA Residence Experience Fidelity

**Branch:** `phase8-era-fidelity` (branched from `phase-7-client-integration` `6746594`)  
**Reference Material:** `ref_frames/ref_001.png`–`ref_041.png` (`20.44s` at `2 fps`, extracted from `era-residence-walkthrough.webm`; note `video_1.mp4` was not present in workspace)  
**Current Recording:** `cur_frames/cur_001.png`–`cur_095.png` (`47.30s` at `2 fps`, extracted from `C:\Users\swapn\Videos\Screen Recordings\Screen Recording 2026-12-13 200554.mp4`)

---

## 1. Frame & Timestamp Observation Table

| Issue | Reference Frames (`ref_frames/`) | Current Frames (`cur_frames/`) | Observed Moment |
|---|---|---|---|
| **01 — Preloader & Hero Opening** | `ref_001`–`ref_015` (`0.0s`–`7.5s`) | `cur_001`–`cur_005` (`0.0s`–`2.5s`) | `cur_005` shows `Courtyard` bleeding through `Crafted in Stone, Teak & Light` inside `portalOutRef`; arch emergence feels abrupt. |
| **02 — Hero Dwell & Editorial Card** | `ref_016`–`ref_020` (`8.0s`–`10.0s`) | `cur_013`–`cur_017` (`6.5s`–`8.5s`) | `cur_015` shows full-bleed hero rushing quickly past dwell/card during normal wheel scrolling (`end: '+=190%'`). |
| **03 — Hero Exit Seam** | `ref_020`–`ref_021` (`10.0s`–`10.5s`) | `cur_005`–`cur_020` (`2.5s`–`10.0s`) | Subpixel dark edge/curved SVG seam between `#hero` Travertine portal and `#storytelling`. |
| **04 — Storytelling Asymmetric Layout** | `ref_022`–`ref_024` (`11.0s`–`12.0s`) | `cur_023`–`cur_027` (`11.5s`–`13.5s`) | `cur_025` shows centered heading above two grid images instead of an asymmetric editorial spread. |
| **05 — Dusk Community Band & Dome** | `ref_026`–`ref_030` (`13.0s`–`15.0s`) | `cur_029`–`cur_033` (`14.5s`–`16.5s`) | `AmenitiesSection` uses two light-ground image cards with a hard boundary instead of a full-bleed dusk composition, circular CTA, and rising dome. |
| **06 — Dual-Column Image Merge** | `ref_032`–`ref_036` (`16.0s`–`18.0s`) | `cur_038`–`cur_042` (`19.0s`–`21.0s`) | `cur_040` merges two *different* images (`arch-timber-louver-portrait.jpg` + `exhibition-courtyard.jpg`), leaving an obvious seam instead of fusing one image seamlessly. |
| **07 — Nav Contrast & Gallery Collision** | `ref_025` (`12.5s`, bright sky) | `cur_025`, `cur_072`–`cur_076` | Top-right `Select a Residence / ENQUIRE / MENU` has no adaptive glass pill backdrop and collides with Gallery filter pills. |

---

## 2. Issue-by-Issue Diagnosis

### Issue 01 — Preloader and Hero Opening (`Preloader.tsx`, `HeroSection.tsx`)
- **Reference Behavior:** Clean opaque opening title stage with zero bleed-through; small arch emerges smoothly from bottom-center and expands to full-bleed.
- **Current Behavior (`cur_005.png`):** `Courtyard` from the title stage bleeds through `portalOutRef`; `archPortalRef` starts at `inset(48% 49% 48% 49%)` instead of bottom-center `inset(88% 43% 0% 43% round 999px 999px 0 0)`.
- **Root Cause:** `Preloader` fades `opacity` while `heroTitleGroupRef` (`z-30`) sits at a stacking level that bleeds during rapid scroll/portal overlap, and `portalOutRef` is rendered in DOM before `0.76`.
- **Intended Correction:** Ensure opaque `Preloader` backdrop + zero bleed-through; start `archPortalRef` at `inset(88% 43% 0% 43% round 999px 999px 0 0)` → `inset(0% 0% 0% 0% round 0px)`; keep `portalOutRef` hidden (`visibility: hidden` / `opacity: 0`) until `PORTAL_REVEAL_AT = 0.76`.
- **Regression Risks:** Breaking `Preloader` `onComplete` timing or mobile hero visibility.
- **Acceptance Criteria:** Zero bleed-through in `0.00–0.20`, smooth bottom-center arch emergence, `portalOutRef` hidden until `0.76`.

### Issue 02 — Hero Dwell and Editorial Card (`HeroSection.tsx`)
- **Reference Behavior:** Generous dwell on full-bleed hero with sky-to-courtyard vertical glide, floating editorial card, and bottom-center CTA before outgoing portal.
- **Current Behavior (`cur_015.png`):** `end: '+=190%'` rushes through `0.46–0.76` under normal wheel scrolling.
- **Root Cause:** Short pin distance (`+=190%`) and compressed dwell chapter.
- **Intended Correction:** Expose `HERO_END = '+=240%'` and rebalance chapters (`0.00–0.20`, `0.20–0.38`, `0.38–0.74`, `0.74–0.76`, `0.76–1.00`).
- **Regression Risks:** Pin spacer collisions with `ArchitectureSection` Part 1 if `ScrollTrigger.refresh()` is omitted.
- **Acceptance Criteria:** Card & `Explore Masterplan ↓` pill dwell comfortably during wheel scroll and reverse cleanly.

### Issue 03 — Hero Exit Seam (`HeroSection.tsx`, `ProjectIntroSection.tsx`)
- **Reference Behavior:** Seamless Travertine transition with zero dark horizontal line or subpixel gap.
- **Current Behavior:** Top of `#storytelling` has a curved `#1B1D1A` SVG wave (`fill-[#1B1D1A]`) and `-mb-1` / `-mt-px` seam over `#hero`'s dark base.
- **Root Cause:** `#hero` base remains `#1B1D1A` behind `portalOutRef`, and `#storytelling`'s top SVG draws a dark `#1B1D1A` shape against `#E8E3D9`.
- **Intended Correction:** Full-bleed `#F3EFE7` Travertine backing layer at `>= PORTAL_REVEAL_AT` + flush `#F3EFE7` / `#E8E3D9` boundary (`~2px` overlap) without dark SVG seam.
- **Regression Risks:** Contrast flip timing for `Navbar`.
- **Acceptance Criteria:** Zero black line, zero white flash, clean reverse scroll.

### Issue 04 — Storytelling Asymmetric Editorial Layout (`ProjectIntroSection.tsx`)
- **Reference Behavior:** Asymmetric dark-toned left architectural image + taller right portrait courtyard image + large editorial serif statement (`EVERY DETAIL HAS A PURPOSE.`) + restrained spec list.
- **Current Behavior (`cur_025.png`):** Centered heading above two grid images.
- **Intended Correction:** Asymmetric editorial composition with Basalt-toned left frame, taller right courtyard portrait, `EVERY DETAIL HAS A PURPOSE.`, supporting copy, and verified conceptual spec list from `projectData.ts` (Material palette, Private outdoor spaces, Architectural expression, Natural light).
- **Regression Risks:** Mobile stacking overflow.
- **Acceptance Criteria:** Distinct left/right motion entrances, zero unverified specs.

### Issue 05 — Dusk Community Band and Rising Dome (`AmenitiesSection.tsx`)
- **Reference Behavior:** Full-bleed dusk scene + floating circular CTA + rising cream dome with oversized typography transitioning seamlessly into the next light section.
- **Current Behavior:** Side-by-side light cards (`community-walkway.jpg`, `amenity-gate.jpg`) with hard bottom boundary.
- **Intended Correction:** Full-bleed `hero-evening.jpg` / `amenity-gate.jpg` dusk composition, keyboard-accessible circular CTA (`EXPLORE RESIDENCES`, stops rotation under `prefers-reduced-motion`), and scrubbed rising `#F3EFE7` Travertine dome (`THE SPACE TO LIVE DIFFERENTLY`).
- **Regression Risks:** Reduced-motion or mobile readability over dusk image.
- **Acceptance Criteria:** Smooth dome emergence, accessible circular CTA, zero hard boundary.

### Issue 06 — Dual-Column Image Merge (`ArchitectureSection.tsx` — Part 2 ONLY)
- **Reference Behavior:** Two staggered halves of **one** source image converge horizontally and vertically (`gap: 0px`, `yPercent: 0`) into a seamless unified panorama with sweeping oversized `ARCHITECTURE` typography.
- **Current Behavior (`cur_040.png`):** Uses two *different* images (`arch-timber-louver-portrait.jpg` + `exhibition-courtyard.jpg`), showing a visible seam.
- **Intended Correction:** Use **one** single source image (`arch-stone-timber.jpg`) split into left/right halves (`backgroundSize: '200% 100%'` or scaled `<img>` halves with matching focal alignment) that converge seamlessly to `gap: 0px`, overlaid with oversized `ARCHITECTURE` + `A dialogue between stone, timber and light.` and restrained lower-left caption.
- **Regression Risks:** Modifying Part 1 (`circle(16%)` → `circle(85%)`). **Part 1 must remain 100% untouched.**
- **Acceptance Criteria:** Seamless unified image at merge completion, Part 1 pre/post screenshots identical.

### Issue 07 — Navigation Contrast & Gallery Collision (`Navbar.tsx`, `GallerySection.tsx`)
- **Reference Behavior:** Adaptive legible chrome over sky/bright/dark images; zero collision with Gallery filters.
- **Current Behavior (`cur_025.png`):** Unbacked top-right links lose contrast over bright/dark image edges and overlap Gallery filter pills.
- **Intended Correction:** Theme-aware frosted pill (`px-4 py-2.5 rounded-full backdrop-blur-md`, Travertine 80% on light / Basalt 65% on dark) around top-right action stack + responsive `pt-28` on `GallerySection`.
- **Regression Risks:** Breaking `Select a Residence` / `Enquire` / `Menu` testids or mobile menu.
- **Acceptance Criteria:** High contrast over all sections, zero overlap with Gallery filters.

---

## 3. Protected Code Snapshot: `ArchitectureSection.tsx` Part 1

```tsx
// Lines 20-60 (FROZEN — DO NOT MODIFY)
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop || !circleStageRef.current || !circleMaskRef.current) return;

    const ctx = gsap.context(() => {
      // Pinned Scroll-Scrubbed Circular Architectural Image Reveal (reverses smoothly)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: circleStageRef.current,
          start: 'top top',
          end: '+=1000',
          pin: true,
          scrub: 0.9,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        circleMaskRef.current,
        { clipPath: 'circle(16% at 50% 52%)' },
        { clipPath: 'circle(85% at 50% 50%)', duration: 1, ease: 'power2.inOut' },
        0
      )
        .fromTo(
          circleImgRef.current,
          { scale: 1.14, yPercent: 4 },
          { scale: 1.0, yPercent: 0, duration: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          circleTitleRef.current,
          { y: 20, opacity: 0.85 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
          0.3
        );
    }, circleStageRef);

    return () => ctx.revert();
  }, [ready]);
```

## 4. 5-Viewport "Before" Baseline Captures
Saved in `C:\Users\swapn\.gemini\antigravity\brain\dd45a780-13fd-45ac-ae69-7eb3c88bf19a\scratch\p8_baseline\`:
- `before_1440x900_hero.png`, `before_1440x900_arch_part1.png`
- `before_1024x768_hero.png`, `before_1024x768_arch_part1.png`
- `before_768x1024_hero.png`, `before_768x1024_arch_part1.png`
- `before_390x844_hero.png`, `before_390x844_arch_part1.png`
- `before_360x800_hero.png`, `before_360x800_arch_part1.png`
