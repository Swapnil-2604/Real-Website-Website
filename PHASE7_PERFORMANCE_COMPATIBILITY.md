# PHASE 7.7 — PERFORMANCE & BROWSER COMPATIBILITY
## Monolith & Courtyard

### 1. Actual LCP Breakdown (`audit_v7.mjs`, Chromium/Edge `1440×900`)

| Stage / Metric | Measured Value | Explanation |
|---|---|---|
| `domInteractive` | `66 ms` | HTML + JS parse & React mount |
| Hero Image (`hero-day.avif`, `88 KB`) | `121 ms` | Preloaded AVIF download & decode |
| Fonts Status | `loaded` | All Google Fonts resolved cleanly |
| LCP Entry #1 (`SPAN` `& Courtyard`) | `2040 ms` | Fires as the ~2.0s Stone Portal preloader completes |
| LCP Entry #2 (`IMG` `hero-day.avif`) | `2556 ms` | Actual visual Hero LCP after Stone Portal reveal completes |
| Cumulative Layout Shift (`CLS`) | `0.0048` | Near-zero layout shift |
| Throttled Network (Fast 3G, `390×844`) | `3742 ms` | Hero visible at `3.74 s` under 1.5 Mbps / 150ms RTT |

### 2. Browser Compatibility Coverage

- **Chromium / Edge:** Verified locally across `1440×900`, `1024×768`, `768×1024`, `390×844`, and `360×800` (AVIF/WebP `<picture>`, `640w` mobile selection, reduced-motion, image fallback, focus traps).
- **Firefox & WebKit:** Binaries not installed locally; automated cross-browser CI workflow added at `.github/workflows/ci-qa.yml` to run `chromium`, `firefox`, and `webkit` on push/PR.
