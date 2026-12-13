# PHASE 6 — ENQUIRY INTEGRATION SPECIFICATION
## Monolith & Courtyard

---

## 1. Current Frontend Boundary (`prototype/src/services/enquiryService.ts`)

- **Prototype Mode (Default):** When `VITE_ENQUIRY_ENDPOINT` is unset, `submitEnquiry()` returns `{ delivered: false, mode: 'prototype', referenceId: 'PROTO-...' }` and displays an explicit prototype notice.
- **Client Protections Implemented:**
  - Required & format validation (`validateEnquiry`: name ≥ 2 chars, phone 7–15 digits, optional email regex).
  - Hidden honeypot field (`website`) to reject automated bot submissions.
  - Client-side 8s rate-limit cooldown (`rateLimitBlocked: true`) + disabled submit button while in flight.
  - `AbortController` `10,000ms` request timeout + explicit `429` / `4xx/5xx` error handling.
- **Security Rule:** Zero API keys or CRM secrets are stored in `VITE_*` variables.

## 2. Required Backend Contract (`POST ${VITE_ENQUIRY_ENDPOINT}`)

### Request (`application/json`)
```json
{
  "intent": "visit" | "pricing",
  "unit": "A-04" | "Row A (A-01 to A-10)" | "Any Available Residence",
  "name": "string (min 2 chars)",
  "phone": "string (7-15 digits)",
  "email": "string (optional, valid email)",
  "message": "string (optional)"
}
```

### Expected Responses
- **`200 OK` / `201 Created`:** `{ "referenceId": "REQ-..." }` — triggers confirmation UI.
- **`400 Bad Request`:** Server-side validation failure.
- **`429 Too Many Requests`:** Server-side IP/session rate limit exceeded.

### Server-Side Requirements (Pending Client Backend)
1. Re-validate all fields server-side (never trust client validation alone).
2. Enforce IP/session rate limiting and optional Turnstile/reCAPTCHA verification if exposed publicly.
3. Store/forward PII over TLS with retention policy and consent disclosure.
