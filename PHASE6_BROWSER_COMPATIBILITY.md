# PHASE 6 — BROWSER COMPATIBILITY REPORT
## Monolith & Courtyard

---

## 1. Test Environment & Honesty Disclosure

- **Chromium / Microsoft Edge (Verified Locally):** Executed full Playwright suite (`audit_v5.mjs`, `audit_v6.mjs`) against production `dist/`.
- **Firefox & WebKit:** **NOT EXECUTED LOCALLY** — Playwright Firefox (`firefox-1586`) and WebKit (`webkit-2405`) browser binaries are not installed in the local test environment. Must be executed in CI or a provisioned browser-testing environment prior to production cutover.

## 2. Chromium / Edge Verified Matrix

| Capability | Result | Notes |
|---|---|---|
| AVIF / WebP `<picture>` loading | **PASS** | `23/23` `<img>` elements resolved to `.avif`/`.webp`; `640w` variants selected at `390×844` & `360×800`. |
| Image network failure fallback | **PASS** | Aborting `**/images/amenity-gate*` rendered `SafeImage` fallback (`fallbackVisible: true`) without console/page errors. |
| Navigation & ScrollTrigger / Lenis | **PASS** | Zero console/page errors; `spaRouteOk: true`; zero horizontal overflow across all 5 viewports. |
| Dialogs, Drawer, Lightbox, Plan Zoom | **PASS** | Focus trapping, `Escape` dismissal, and focus restoration verified. |
| Enquiry Validation & Rate Limit | **PASS** | Field validation errors (`role="alert"`) and 8s cooldown (`rateLimitBlocked: true`) verified. |
