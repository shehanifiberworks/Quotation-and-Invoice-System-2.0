# SFW 2.0 — Step 62.1 Worker Module UI & Order Sheet

මෙය Step 62 මත කරන ලද UI-only upgrade එකකි. Cloud backend, financial transaction logic, invoice editor, saved records, access controls සහ backup keys වෙනස් කර නැත.

## වෙනස්කම්
- Duplicate upper banner removed visually; Close now appears inside the integrated Worker Payments header.
- Mobile only: bottom fixed buttons open existing Worker Credit or Payment History tables as slide-up sheets. Desktop adjustable splitter unchanged.
- Mobile only: Former & Mould Items fullscreen button. Requests native fullscreen and landscape when supported; if the phone browser does not allow orientation lock, rotate device manually. Each item uses a readable two-row grid in landscape with all 14 fields and vertical scrolling retained.
- Desktop: Order Sheet Print chooser for filtered, selected, one RD job, or all active SFW jobs. A4 landscape, 20 rows/page, header and legend on every page. Prints only actual Worker Payments / linked SFW data; no values taken from sample Excel.
- Paid rows pale green, production complete rows pale blue, pending rows pale amber. Size text green only for confirmed completed item, red for pending. IMPORTANT: Main SFW does not store independently completed individual size numbers within one item; per-size partial state is NOT guessed.

## ප්‍රකාශිත නොවන වෙනස්කම්
No upgrade of backend or cloud syncing, no changes to ledger or worker credits, no automatic bank transfer or WhatsApp send. Existing Step 62 Sync backend remains subject to its prior deployment/setup.

## Use
Extract all files into the site root. Back up existing site and use Main SFW Export Backup before replacing. On PC open Workspace → Production & Worker Payments → Order Sheet Print. On mobile tap bottom panel buttons or the Fullscreen / Landscape button.

## Browser testing
Tested through Chromium DOM injection with synthetic data (45 rows): 20 + 20 + 5 on A4, mobile credit/history sheet toggles, landscape all 14 data fields inside viewport and zero script exceptions. On some iPhones orientation lock is unsupported; manual rotation is required. The sample/test records and test PDF are NOT bundled with the deployable app.
