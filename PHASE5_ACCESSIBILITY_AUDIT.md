# PHASE 5 — ACCESSIBILITY AUDIT
## Monolith & Courtyard

---

## 1. Improvements Implemented

- **Focus Visibility (`prototype/src/index.css`):** Added `:focus-visible { outline: 2px solid var(--accent-teak); outline-offset: 3px; }` across all interactive controls on both light (`#F3EFE7`) and dark (`#1B1D1A`) backgrounds.
- **Modal & Drawer Dialog Semantics (`ComparisonModal.tsx`, `PropertyDetailDrawer.tsx`, `FloorPlanExplorerSection.tsx`):**
  - Added `role="dialog"` and `aria-modal="true"` to `ComparisonModal`, `PropertyDetailDrawer` `<aside>`, and the new `FloorPlanExplorerSection` plan-inspection modal.
  - Added `Escape`-key dismissal to `ComparisonModal` and the Floor Plan inspection modal (verified in Playwright: `compareClosedOnEsc: true`, `floorZoomVisible: true`).
- **Accessible Form Validation (`EnquirySection.tsx`, `src/services/enquiryService.ts`):**
  - Added `noValidate` with explicit `validateEnquiry()` checks for Name, Phone/WhatsApp, and Email.
  - Bound `aria-invalid` on inputs and `role="alert"` inline error messages (`enquiry-error-name`, `enquiry-error-phone`, `enquiry-error-email`).
  - Added `disabled={submitting}` duplicate-submission guard.
- **Reduced Motion:** Verified `reducedMotion: 'reduce'` context renders Hero and Storytelling immediately without invisible elements (`reducedMotionOk: true`).
- **Image Alt Text:** All 20 `SafeImage` assets carry descriptive architectural `alt` attributes.
