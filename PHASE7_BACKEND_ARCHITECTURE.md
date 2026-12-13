# PHASE 7.3 — BACKEND ARCHITECTURE DECISION
## Monolith & Courtyard

### Architecture Options Evaluated

| Criterion | 1. Serverless Function + Managed DB (Recommended) | 2. Dedicated Node.js + Express Server | 3. Direct CRM Native Enquiry API |
|---|---|---|---|
| **Hosting** | Co-located on Vercel (`/api/enquiry`) | Separate VPS / container hosting | Third-party CRM SaaS |
| **Security** | Server-side env secrets, TLS, no CORS exposure | Requires manual TLS, firewall, process mgmt | Often requires proxy anyway to hide API key |
| **Data Storage** | Managed Postgres / Supabase (free/low tier) | Self-managed Postgres + backups | Stored inside client CRM only |
| **Maintenance** | Minimal (zero server patching) | High (OS, Node, uptime monitoring) | Low, but locked to CRM vendor schema |
| **Cost** | \$0–\$20/mo at launch scale | \$15–\$50+/mo fixed | Included with client CRM license |
| **Integration Complexity** | Low (single `POST /api/enquiry` route) | High | Medium (varies by CRM auth/CORS) |

### Recommendation

Select **Option 1: Vercel Serverless Function (`/api/enquiry`) + Managed Database + CRM Webhook Forwarding**. It keeps the frontend static on Vercel, protects CRM credentials server-side, stores an auditable backup of every lead before forwarding to the client's CRM, and incurs zero paid infrastructure until the client approves launch.
