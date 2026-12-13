# PHASE 5 — VERIFIED CONTENT REGISTER
## Monolith & Courtyard

All centralized project metadata in `prototype/src/data/projectData.ts` (`PROJECT_DATA`) uses explicit verification statuses: `verified` | `pending` | `illustrative` | `unavailable`.

| Category | Field | Current Value | Status |
|---|---|---|---|
| **Identity** | Project Name | `Monolith & Courtyard` | `verified` |
| **Identity** | Total Residences | `20` (`Row A: A-01–A-10`, `Row B: B-01–B-10`) | `verified` |
| **Identity** | Typology | `Contemporary Duplex Row Houses` (Gated Community) | `verified` |
| **Inventory** | Unit Availability | Sample distribution (`Prototype: Available/Reserved/Sold` badge disclosure) | `pending` |
| **Pricing** | Unit Pricing | `Pricing on Request (Pending Client Tariff)` | `pending` |
| **Areas** | Carpet / Built-Up / Plot | `Pending Client Verification` / `Sample: Pending CAD` | `pending` |
| **Floor Plans** | Ground & First Floor Drawings | Schematic SVG (`Illustrative Prototype · Pending Client CAD`) | `illustrative` |
| **Location** | Address & Landmarks | `[Project Location]`, `[Highway Corridor]`, `[Transit Access]`, `[Schools]`, `[Healthcare]`, `[Retail & Lifestyle]` | `pending` |
| **Legal** | RERA & Possession | `Pending Client Verification` | `pending` |
| **Enquiry** | Backend CRM / WhatsApp | Frontend validation + `submitEnquiry` service (`mode: 'prototype'`) | `unavailable` |
