SFW 2.0 — STEP 55 WEB/PWA (2026-12-07)
Developer: VibeX App Solutions

CHANGE SUMMARY
- NEW: existing numeric Quotation/Invoice number max + 1. No number consumed just by opening Settings or Preview.
- SETTINGS: document number shows active new quotation number, or suggested next number if editing previously manually saved document. Old inflated Settings values do not override a higher saved number.
- EDIT NO: Offline password required to change Quotation/Invoice number in editor, sheet preview, New dialog, or Settings starting number. Offline password is a local access control; not server-side authorization.
- ADVANCE: standard Invoice and Quotation text is “Please give [number]% Advance payment.” and the percent input remains. Legacy exact default Invoice phrase is migrated without modifying custom terms.
- UNIFIED LIST: Dashboard, Saved Drafts Manager, Job Tracker, and Sheets Register use the same registry for manually saved documents and meaningful automatic drafts; legacy duplicate auto/manual snapshots of the same document are shown once. Invoices are not counted as quotation jobs.
- NEW IN TRACKER: a fresh quotation is registered immediately as an Auto Draft and updates the dashboard; explicit Save still promotes it to a manually saved record.
- SHEET PREVIEW: Register preview supports both manual and auto drafts.

INSTALLATION
1) Export Backup File first; preserve your current website backup too.
2) Extract ZIP and copy ALL files to your GitHub Pages repository root.
3) Refresh the site or installed PWA. Cached versions may need a restart/reload.
4) Test quotation numbering after syncing any Google Sheets records. Offline devices do not know about unsynced files elsewhere.

TESTS
- JavaScript syntax check, ZIP integrity, and synthetic browser UI test with manual+auto+invoice records.
- Example: max 426 -> new 427; Dashboard 3 records (2 quotations / 1 invoice), Saved Drafts 3, Tracker 2 jobs, Sheets Register 3. Adding NEW 427 increments tracker to 3 and register to 4.
- Password-protected edit 427 -> 500 modifies the current auto draft. Manual old numbers remain unchanged.
- Full end-to-end deployment on a real phone/GitHub Pages/Google Sheets not performed in this environment.

SECURITY / DATA
- Password is verified against the existing device-specific Offline Password, which is client-side. Static-site browser storage is not encrypted. For sensitive shared business records, protect cloud APIs with server-side authorization.
- Back up before replacing and verify old saved records remain after reload.
