SFW 2.0 STEP 57 — Web App / PWA
====================================
1. WORKSPACE: Desktop navigation now uses available height evenly. On small-height screens
   it scrolls internally to keep every action accessible. Mobile drawer unchanged.
2. Firebase Email/Password: the public Web API Key supplied by the owner is now a built-in
   fallback. No need to re-enter on every browser/device; changing to another Firebase project
   is still possible from Security Settings. No email passwords are embedded.
3. General Settings: corrected the Terms/Notes/Cloud tab-to-panel mapping by removing the
   misplaced Quick Edit section and using explicit panel identifiers. Cloud tab once again
   shows Apps Script URL, access key, Save, Test, Sync and Upload controls.
4. No document data, quotations, invoice numbering, or cloud access keys modified by this patch.

HOW TO INSTALL
- Export a backup of saved documents first. Do not clear browser storage.
- Extract this ZIP and upload ALL files to the GitHub Pages repository root.
- Reload; if old UI remains, close all installed app windows and reload the HTTPS page.
- Verify Settings > General > Cloud and Firebase Email/Password login.

SECURITY
- Firebase Web API Key is a public browser-side identifier, NOT a secret or authentication token.
- Never embed Firebase account passwords or Google Apps Script cloud access keys in frontend.
- Actual data access must be restricted by backend authorization.
- For a public key, configure appropriate Google Cloud API restrictions where compatible.

This package is WEB/PWA only; EXE/APK are not rebuilt.
