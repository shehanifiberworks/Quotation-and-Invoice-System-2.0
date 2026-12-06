SFW 2.0 — Step 52 | Web/PWA Former Delivery Tracking and D.O. Number Reservations
Developer: VibeX App Solutions | Visible app version 2.0

WHAT CHANGED
1. Right Quotation Job Tracker remains CLOSED by default and read-only except previous Complete/Paid ticks.
2. Two buttons are added at the BOTTOM: Delivered Formers and Pending Formers. Each opens a compact read-only list with RD No, Former Name, Side, Size, Delivery Date, Delivery No.
3. A Former is DELIVERED only after explicitly opening that item's Delivery Order and clicking "Delivery Sheet OK — Confirm Delivered". This calls the existing Save workflow. Merely entering Delivery Date and Delivery Number does NOT make the Former delivered. The confirmation can be reversed from the same Delivery Sheet.
4. All quotation item Delivery Numbers auto-fill as soon as the job has an RD No, even if Delivery Dates are empty. These numbers are provisionally reserved, not evidence of delivery.
5. The first D.O. number can be changed; other item numbers are recalculated within that quotation. A confirmed Delivery Sheet must be undone before its first number can be changed.
6. Items sharing the same Delivery Date within one quotation automatically share one Delivery Number. If they were given unique numbers, later unconfirmed numbers compact within that same quotation. Already-confirmed Delivery Sheets keep their previously issued numbers unchanged.
7. Numbers held by any other quotation are NOT reassigned. A reservation ledger keeps ALL previously issued numbers. On save, the list of that quotation's reserved numbers is saved with the document to preserve gaps after cloud sync.
8. EXAMPLE: A five-item quotation with 250,251,252,253,254; items 2+3 get the same date => 250,251,251,252,253 (if items 4/5 were not already confirmed). 254 is HELD/UNUSED; a second quotation already allocated 255 remains at 255.
9. Delivered Qty shown in Job Tracker now sums only those item quantities whose Delivery Sheet has been explicitly confirmed and saved, not just those with a Delivery Date and D.O. number. Legacy records without explicit confirmations are PENDING until checked.
10. The original invoice/quotation A4 layouts, logo, mobile fit and WhatsApp preview were retained. Service Worker cache changed to Step 52 so updates replace the older offline shell.

IMPORTANT LIMITATIONS
- This build uses browser localStorage for reservations. Reservation changes are also included in the existing Backup Export/Import, and each saved quotation now contains its historical reservation slots. Saved quotations can be synced through the application's existing cloud connector, but a GLOBAL ATOMIC allocator across concurrent devices is NOT implemented. Avoid creating two new quotations on different offline devices at the same time; review D.O. numbers when syncing.
- Save a quotation after making changes, and keep backups. Confirmed status is only visible in the Saved Quotations tracker after Save.
- No production mobile-device or real cloud concurrency validation has been performed here.

INSTALL
1. Back up the existing site and download the application Backup JSON first.
2. Extract this ZIP; upload its CONTENTS to the same GitHub Pages site folder, overwriting previous site files.
3. Reload the PWA or refresh twice if an old service-worker shell persists.
4. Verify existing quotations and test with a NEW quotation first; do not overwrite live records merely for testing.

QA PERFORMED
- JavaScript syntax; D.O. reservation example 250–255; grouping; held number conflict; preserve confirmed D.O. numbers; confirmation Save payload; Former list counts and table, desktop/mobile layouts; ZIP CRC/integrity.
