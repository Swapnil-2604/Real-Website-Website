# PHASE 7.5 — INVENTORY INTEGRATION ARCHITECTURE
## Monolith & Courtyard

- **Preserved Structure (`prototype/src/data/residences.ts`):** All 20 residences (`A-01`–`A-10`, `B-01`–`B-10`), Row A / Row B / Corner / Mid-Row / Availability filters, `PropertyDetailDrawer`, `ComparisonModal`, and Enquiry prefill remain intact.
- **Honest Prototype Labeling:** `PropertyDetailDrawer.tsx` and `InteractiveMasterplanSection.tsx` label sample statuses as `Prototype:` / `LIVE INVENTORY & AREAS PENDING CLIENT VERIFICATION`.
- **Target Live Inventory Record Schema:**
  - `id` (`A-01`–`B-10`), `row` (`Row A` | `Row B`), `unitCategory` (`Corner` | `Mid-Row`), `verifiedConfiguration`, `floorPlanRef` (linked via `UNIT_FLOOR_PLANS`), `verifiedArea`, `pricing`, `availability`, `lastUpdatedAt` (ISO-8601).
- **Status:** Pending live inventory feed / client tariff sheet.
