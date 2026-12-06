SFW QUOTATION & INVOICE 2.0 — STEP 50 (WEB PWA)
Developer: VibeX App Solutions

01. RIGHT QUOTATION JOB TRACKER
* Right side icon rail "Quotation Job Tracker" > click arrow to expand/collapse.
* On narrow desktop screens it overlays the page so the original editor stays readable.
* On mobile click "Quotation Jobs" at the bottom-right. Tap × or outside to close.
* The tracker lists MANUALLY SAVED quotations from the current browser's sfg_all_drafts (Google Sheet sync can load saved documents); invoices and Auto Drafts are excluded.
* From saved records, Job Date, PO/PR No, RD No, Order Qty, Complete Date, and Price are prefilled.
* Price defaults to sum(qty * unit price) plus tax where that quotation's tax option is enabled. Values can be overridden in the tracker without overwriting the original quotation.
* Delivery Qty begins at zero (unless you enter a value). Partial deliveries are not guessed from item qty.
* 'Job complete' checkbox and 'Paid' checkbox are separate; marking Paid means the entire tracked price has been paid.
* Job completion auto-fills today's date only if no complete date exists; date may be edited separately.
* ALL saved quotations are included in totals regardless of search/filter: Total Rs, Paid Rs, Pending Rs.
* Search by quotation, customer, Job Date, PO or RD; filters All/Incomplete/Complete/Unpaid/Paid.
* 'Open' opens the original quotation editor. 'CSV' exports a tracker sheet.

02. DATA STORAGE AND BACKUP
* Tracker status, manual delivery qty and edits are saved under sfw_quotation_job_tracker_v1 in THIS browser/device.
* Paid status is also mirrored to sfg_document_payment_metadata_v1 for existing app compatibility.
* Original quote documents are NOT modified by tracker edits.
* Existing Export Backup File now includes jobTracker and paymentMetadata; Import restores/merges them.
* Cloud sync of quotation documents DOES NOT automatically cloud sync tracker-specific metadata; use Export/Import Backup JSON to transfer tracker status across devices.
* Do not clear browser storage until a verified backup has been exported.

03. WEB/PWA INSTALL
* ZIP extract > upload ALL contents of web-app/ to GitHub Pages repository root; keep file names and paths.
* Test and install via HTTPS from Chrome/Edge using Install app or Add to home screen.
* Existing browser/PWA service-worker may require a reload to update to Step 50. Icon is the approved no-border SFW 2.0.
* No modifications to print document layout, seals, QR, original invoice or quotation forms.

04. BASIC VALIDATION
* Save a quotation > tracker appears > change Delivery Qty, Job complete, Paid > reload > confirm persistence.
* Add second quote and check totals; unmark paid and confirm pending total changes.
* Export Backup > Import Backup in another TEST browser profile > confirm data.
* Print a quotation; job tracker should NOT appear on A4.
* For cloud users: load documents with existing Sync. Tracker overrides remain local.
