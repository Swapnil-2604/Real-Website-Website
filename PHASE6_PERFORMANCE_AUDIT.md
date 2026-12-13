# PHASE 6 — PERFORMANCE AUDIT
## Monolith & Courtyard

Measured on production `prototype/dist` build in headless Chromium/Edge (`1440×900`, `audit_v6.mjs`):

| Metric | Measured Value | Target | Status |
|---|---|---|---|
| **Cumulative Layout Shift (CLS)** | `0.0056` | `< 0.1` | **PASS** |
| **Total Blocking Time (TBT)** | `71 ms` | `< 200 ms` | **PASS** |
| **Interaction Latency (INP proxy)** | `138 ms` | `< 200 ms` | **PASS** |
| **Largest Contentful Paint (LCP)** | `4424 ms` | `< 2500 ms` (post-preloader) | *Note: includes intentional ~2.0s Stone Portal preloader* |
| **Fonts Status** | `loaded` | `loaded` | **PASS** |
| **Image Transfer (17 desktop renders)** | `2,677 KB` (`~2.6 MB`) | Optimized AVIF/WebP | **PASS** (down from `16.84 MB` raw JPEGs) |
| **JS Bundle Size** | `140.32 kB` gzipped (`438 KB` raw) | Lean SPA bundle | **PASS** |

## Bottleneck Notes

- The `4424 ms` LCP reflects the intentional Stone Portal preloader animation before the Hero image reveals (`Preloader.tsx`); no layout shift (`0.0056`) or main-thread blocking (`71 ms` TBT) occurs during reveal.
- All 20 below-the-fold renders load lazily via `<SafeImage>` `<picture>` with AVIF/WebP `srcSet`.
