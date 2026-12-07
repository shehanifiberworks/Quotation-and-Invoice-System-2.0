# SFW 2.0 — Step 61 · Production & Worker Payments integration

- Base: SFW Step 60 Web/PWA. This package is a complete site to deploy to GitHub Pages.
- Workspace > Production & Worker Payments opens an embedded worker interface. The old Template Gallery is now General Settings > Theme > Templates.
- The main worker module starts with NO test/sample workers, payments, or jobs. Saved Quotations / Auto Drafts from the same website are read automatically; no file import required for same-origin data.
- Former and Mould details are read-only; production worker and rate are editable. Delivery Confirmed Formers become Complete, Pending Formers remain Pending. Mould completion is managed separately.
- Worker money records use a new key: sfw_worker_payments_main_v1. Old V5.3 demo/sample payments are NOT imported automatically.
- Main SFW Export Backup File includes the new Worker Payments ledger. A Main SFW backup import restores Worker Payments if the current ledger has no actual workers or payments; otherwise it PRESERVES existing ledger rather than overwriting financial history.
- Reversals and worker removal use the Main SFW offline password on the same origin. No cloud secret or payment password is hardcoded.
- This is local-browser integration, NOT live Google Sheets worker-payment synchronization. Multi-device simultaneous edits require a separate secure backend and reconciliation, not just client-side localStorage.
- Deployment: Backup current main SFW, unpack ALL files at repository root, wait for PWA cache to refresh, sign in, open Workspace > Production & Worker Payments.
- Worker payment backup JSON from original Demo V5 may be imported manually through Import Backup after review; never automatically merged.
