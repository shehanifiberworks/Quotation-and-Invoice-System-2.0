SFW Quotation and Invoice System 2.0 — Step 56 Web/PWA
Developer: VibeX App Solutions

STEP 56 CHANGES
----------------
1) General Settings contains independent editors for QUOTATION TERMS & CONDITIONS and INVOICE TERMS & CONDITIONS, with Edit/Add support. Shortcut buttons jump to either editor. Four standard term lines stay editable; additional lines can be added or removed.
2) Only the INVOICE stock advance term is now "An advance payment of {advance}% has been received for this order." The advance percentage input stays visible. The QUOTATION stock term remains "Please give {advance}% Advance payment." User-customized invoice sentences are not replaced except the previous stock sentence.
3) All Job-facing lists share a single read-only logical job index:
   - Dashboard: one card per Job
   - Saved Drafts Manager: one option per Job
   - Quotation & Invoice Sheets Register: one row per Job
   - Quotation Job Tracker: one row per Job (including invoice-only Jobs)
   Job identity uses BOTH RD No AND Quotation/Invoice No. When either identifier is missing, the draft remains a separate item to avoid accidental merges.
4) A Job with a Quotation and Invoice keeps BOTH ORIGINAL RECORDS. Dashboard and Register provide separate actions for each. Saved Draft selection prompts which version to open. No existing saved documents are automatically deleted or renumbered. If deleting one Job from Saved Draft Manager, explicit warning names the count of original documents to be deleted.
5) Workspace menu is more compact; vertical scrollbars are hidden, with overflow still scrollable on unusually short windows.
6) Firebase API key setup now explains the difference between the Firebase apiKey and Google Apps Script URL and rejects obvious URL inputs.
7) New PWA service worker cache version ensures modified CSS and JavaScript are refreshed after deployment.

IMPORTANT ABOUT COUNTS
----------------------
"Total Jobs" matches the Job count in the four places when using the same loaded local/cloud data and no filters. A Job may contain both a Quotation and an Invoice. Therefore the separate "With Quotation" and "With Invoice" category counts can overlap; do NOT add them together and expect Total Jobs.

SAVE AND DEPLOY
---------------
1) BEFORE uploading a new version, use Export Backup File in the previous website. Preserve that backup in a safe location.
2) Extract this ZIP, then upload ALL files into the ROOT of your existing GitHub Pages repository, replacing the old files. Do not upload the outer ZIP itself.
3) Reload the page. If an old version is cached, close and reopen the PWA after refresh; the new service worker updates its cache.
4) Compare Total Jobs in Dashboard, Saved Drafts Manager, Register (All tab), and Tracker (All filter).
5) Test a Job that has both a Quotation and an Invoice; check that each original opens correctly, its Terms are correct, and no data changed.
6) If you use Google Sheets, refresh or sync first. Records on other browsers/devices that were never synchronized cannot be counted locally.

EMAIL LOGIN — FIREBASE
----------------------
The Firebase Web API Key is NOT a Google Apps Script URL, your Google password, or a Cloud Access Key.
A) Open https://console.firebase.google.com/ and create/select a Firebase project.
B) Project settings -> General -> Your apps -> Add web app. Locate the Firebase web config field named apiKey.
C) Authentication -> Sign-in method -> Email/Password -> Enable.
D) Authentication -> Users -> Add user and provide an email and a NEW unique password for that Firebase user. Do not reuse your email inbox password.
E) In the app, sign in using Offline Password first; Settings -> Security & Password -> Firebase Web API Key -> paste the apiKey -> Save Email Login Configuration.
F) Log out. Choose Email & Password and enter the Firebase user's credentials.
G) If needed, in Firebase Authentication Settings -> Authorized domains, allow the actual website domain.
Firebase email sign-in is a client-side access gate here; it does NOT, by itself, secure the Google Apps Script/Sheets backend or locally stored documents. Enforce real permissions on the backend before publishing confidential files.

TESTING & LIMITATIONS
---------------------
- JavaScript syntax checks (all root JS files + inline scripts in index/documents) passed.
- Synthetic test: 6 deduplicated original documents = 5 logical jobs. RD 55 / No 501 Quotation and Invoice show together without erasing either original.
- Simulated DOM tests: Register 5 Job rows, Tracker 5 Job cards, Dashboard 5 Job cards, Saved Drafts 5 Job options. Invoice and quotation subcounts 2 and 4 respectively, overlapping on RD 55 / No 501.
- Runtime DOM errors: none in these isolated tests.
- Actual GitHub Pages, Firebase online login, and real user document data NOT verified in this environment. The browser disallows navigation to the local test site here; test performed by injecting the components into isolated DOM fixtures.
- Cross-device simultaneous numbering and cloud conflicts still require server-side coordination.
