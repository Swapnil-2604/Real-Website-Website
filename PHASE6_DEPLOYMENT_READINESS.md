# PHASE 6 — DEPLOYMENT READINESS
## Monolith & Courtyard

---

## 1. Staging & Production Configuration

- **Vercel Routing & Security (`prototype/vercel.json`):**
  - SPA fallback rewrite (`/(.*) -> /index.html`) verified for direct deep-link navigation (`/residences/A-01` -> `spaRouteOk: true`).
  - Active security headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
  - Immutable 1-year caching (`public, max-age=31536000, immutable`) on `/assets/(.*)` and `/images/(.*)`.
- **Environment-Controlled Indexing (`prototype/vite.config.ts`, `.env.example`):**
  - Staging default (`VITE_ALLOW_INDEXING=false` / unset): emits `<meta name="robots" content="noindex, nofollow" />` and keeps `robots.txt` `Disallow: /`.
  - Production unlock (`VITE_ALLOW_INDEXING=true` + `VITE_SITE_URL=https://<domain>`): Vite `transformIndexHtml` switches robots meta to `index, follow` and injects `<link rel="canonical" href="https://<domain>/" />` + `<meta property="og:url" />`.
- **Secret Hygiene:** Zero secrets in `VITE_*` variables or `dist/assets/*.js`.

## 2. Deployment Instructions

1. **Staging Deploy (Vercel):** Leave `VITE_ALLOW_INDEXING` unset/`false` and `VITE_SITE_URL` empty. Build command: `npm run build`, output directory: `dist`.
2. **Production Cutover (Only After Client Sign-Off & Asset/Data Supply):**
   - Set `VITE_ALLOW_INDEXING=true`, `VITE_SITE_URL=https://<approved-domain>`, and `VITE_ENQUIRY_ENDPOINT=https://<crm-api-endpoint>`.
   - Update `public/robots.txt` (`Allow: /` + Sitemap URL) and `public/sitemap.xml` (`<loc>`).
