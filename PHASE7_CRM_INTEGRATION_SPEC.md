# PHASE 7.4 — CRM INTEGRATION SPECIFICATION
## Monolith & Courtyard

### Lead Lifecycle Statuses

`New` → `Contacted` → `Qualified` → `Site Visit Scheduled` → `Converted` / `Closed`

### CRM Webhook Mapping (Server-Side Only)

| Website Field | CRM Field | Notes |
|---|---|---|
| `referenceId` | `external_lead_id` | Idempotency key (`REQ-...`) |
| `name` | `full_name` | Required |
| `phone` | `phone_whatsapp` | Required, normalized E.164 where possible |
| `email` | `email` | Optional |
| `unit` | `preferred_residence` | `A-01`–`B-10`, Row, or `Any Available Residence` |
| `intent` | `enquiry_type` | `visit` or `pricing` |
| `consent` | `marketing_contact_consent` | Must be `true` |
| `submittedAt` | `created_at` | ISO-8601 UTC |
| `source` | `lead_source` | `monolith-courtyard-web` |

**Status:** Pending client CRM selection and server-side webhook credentials.
