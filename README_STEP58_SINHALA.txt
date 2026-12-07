SFW 2.0 — Step 58 Web/PWA

1. Mobile A4 Preview (Safari): tab switch rendering/width/height CSS repaired; A4 print dimensions unchanged.
2. Cloud Web App URL: existing default URL retained and remains editable from General > Cloud.
3. Cloud Access Key: intentionally NOT embedded in this public GitHub Pages ZIP. On each browser, enter it once and Save Connection; current localStorage behavior preserves it for later visits unless browser storage is cleared. Firebase Email Login cannot securely grant Apps Script access with the current shared-key backend. True cross-device passwordless cloud sync requires a server-side Firebase-token verifier and authenticated Apps Script endpoint.
4. Performance: local PDF bundle deferred until HTML has been parsed; optional external canvas helper loaded after the first page load/idle. Existing PDF/image export fallbacks are preserved.
5. All other SFW 2.0 functions, settings, saved data and icons unchanged.

Deploy: Export Backup File first. Replace existing web files on GitHub Pages. Reopen Safari and close/reopen the installed PWA if using it. Do not clear Safari website data without exporting a backup.
