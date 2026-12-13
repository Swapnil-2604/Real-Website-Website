# PHASE 7.4 — ENQUIRY BACKEND SPECIFICATION
## Monolith & Courtyard

### Frontend Boundary (`prototype/src/services/enquiryService.ts`)

- Collects: `intent` (`visit` | `pricing`), `unit`, `name`, `phone`, `email`, `message`, `consent` (`boolean`), `submittedAt` (ISO-8601), `source` (`monolith-courtyard-web`), plus hidden `website` honeypot.
- Enforces client-side validation (`validateEnquiry`), 8s rate-limit cooldown, `10s` `AbortController` timeout, zero `localStorage` PII persistence, and zero `VITE_*` API secrets.
- Displays confirmation **only** after `200`/`201` server acceptance (or explicit `Prototype preview only` notice when `VITE_ENQUIRY_ENDPOINT` is unset).

### Required Backend (`POST /api/enquiry`)

1. Reject non-empty honeypot (`website`) and enforce IP/session rate limiting (`429 Too Many Requests`).
2. Re-validate `name` (≥ 2 chars), `phone` (7–15 digits), `email` (optional RFC format), and `consent === true` (`400 Bad Request` on failure).
3. Deduplicate identical `(phone, unit)` submissions within a 5-minute window.
4. Persist lead securely in DB, forward to CRM webhook, log non-PII `referenceId` + timestamp, and return `{ "referenceId": "REQ-..." }`.
