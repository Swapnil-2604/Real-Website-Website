# PHASE 7.8 — SECURITY & PRIVACY AUDIT
## Monolith & Courtyard

- **Frontend Bundle & Secrets:** Zero API keys or service-role credentials in `VITE_*` variables or `dist/assets/*.js`. `npm audit --omit=dev` reported `0` vulnerabilities.
- **PII Handling:** Enquiry form data is never stored in `localStorage` or `sessionStorage`. Consent checkbox (`enquiry-consent`) is mandatory before submission.
- **Spam & Abuse Prevention:** Hidden `website` honeypot field, 8s client cooldown, `10s` `AbortController` timeout, and server-side rate limiting/validation specified in `PHASE7_ENQUIRY_BACKEND_SPEC.md`.
- **HTTP Headers (`vercel.json`):** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`.
- **Privacy Notice Requirement:** Client must supply their official Privacy Policy URL/text before public launch.
