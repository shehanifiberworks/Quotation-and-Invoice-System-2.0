# SFW 2.0 — Step 62.10 Minimal UI & Security Patch

**Base version:** Step 62.9. **Deploy to the same GitHub Pages repository root.**

## Changed files (exactly 5)

1. `index.html` — Invoice disabled until RD No entered; Quotation & Invoice Register opens in a separate tab; compact Dashboard with more metadata and summaries; same-origin register job bridge preserved; asset version updates.
2. `documents.html` — Separate Register tab can request the current saved jobs from the main window (opener) without reimplementing the registry.
3. `sfw-order-sheet.js` — Order/PR preview label max 40 characters; remove visible Undo action; Offline Password required for **all** Confirm Paid and Update Date actions; Preview focus control.
4. `sfw-order-sheet.css` — Align payment date and buttons immediately after the shortened job label and widen A4 preview.
5. `sw.js` — Cache revision to prevent stale application shell files from being served.

## Key safety boundaries

- `sfw-quotation-registry.js`, `sfw-job-tracker.js`, `sfw-worker-panel.js`, `worker-payments.html`, cloud backend, reports and payment amount calculations are **unchanged**.
- Removing the visible **Undo** button does **not** erase previous payment audit entries or change the worker payment reversal system.
- A real Main SFW offline password is needed to mark a job Paid or edit its received date. No password is stored in source code.
- Browser-only PWA update: Windows EXE and Android APK are not rebuilt.

## Update steps

1. From existing SFW app, export **Backup File** and from Worker Payments export **Backup Payments**.
2. Back up your existing GitHub repository.
3. Copy **only the five files above** from this ZIP to the GitHub repository root, replacing existing files. Other files stay unchanged.
4. After GitHub Pages deploy, close previous app tabs and hard reload (`Ctrl+Shift+R`) or reload PWA so new Service Worker is installed.
5. Check RD No → Invoice disabled/enabled, Payment Details PIN/Preview, Register new tab, Dashboard and Job Tracker consistency. Do not clear browser storage or reset archived worker records.

## Validation and limitations

- JavaScript syntax validated for all modified scripts and inline scripts.
- Isolated Chromium component test verified 40-character label, row alignment (8 px gap), enlarged preview (889 px at 1550 px viewport), no visible Undo, password required for both confirmation and date editing, incorrect PIN refusal, and valid PIN updating a matching Quotation and Invoice.
- The local environment blocks normal HTTP/file browser navigation, so an end-to-end test of the entire integrated app and actual user's GitHub/Google Sheets is **not verified**. Verify in your published site with a test quotation before relying on it operationally.

