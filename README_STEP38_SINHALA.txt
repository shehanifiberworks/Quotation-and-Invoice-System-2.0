SFW Quotation and Invoice System — Step 38
===========================================

WHAT CHANGED
1. Local Offline Password login for the editor AND Documents Register.
2. The first-run offline password is 862493. Change it immediately under Settings → Security / Login.
3. Email + Password sign-in option using Firebase Authentication REST endpoint.
4. Previously manually saved documents require the CURRENT OFFLINE PASSWORD before an explicit re-save; auto-save remains an independent draft and does not overwrite the manual saved copy.
5. Workspace link to Security / Password and Theme Design.
6. Form labels are nonselectable; text inside entry fields remains selectable for editing.
7. Dark Mode no longer changes printed document text/background colors.
8. Theme Design can set body text, accent text, item-table header, total-band and border colors, independently of selected template.
9. Separate quotation and invoice custom header logos, custom signature, and optional seal by the signature; seal position can be randomized among safe nearby presets.
10. Custom colors/assets persist in local browser storage and a snapshot is included in subsequently manually saved documents and backup JSON records.

INSTALL
- BACK UP EXISTING DRAFTS AND THE WEBSITE FIRST.
- Extract the ZIP and upload the files (including all image/, cloud/ and new sfw-*.js / sfw-*.css) to the website root.
- On the hosted HTTPS website clear refresh/cache and open index.html.
- Sign in under Offline Password with 862493 for the first use on that device.
- Open Quotation Details Settings → Security / Login and change the 6-digit+ offline password.
- Every browser/device has independent offline PIN storage. Do not depend on this for encryption.

EMAIL + PASSWORD LOGIN — SETUP REQUIRED
- Email login cannot work until YOU provide your own Firebase Authentication project.
- In Firebase Console, create/open a project and enable Authentication → Sign-in method → Email/Password.
- Create authorized staff user accounts in Firebase Authentication Users (or a secure admin enrollment flow).
- Obtain the Firebase Web API Key from project configuration.
- Unlock the SFW website using the offline password. Open Settings → Security / Login → Firebase Web API Key and Save Email Login Configuration.
- Lock/log out. Choose Email & Password and enter the Firebase account email and password (online only).
- The API key is a project identifier, not a password. This option verifies sign-in against Firebase Authentication; it does NOT protect the existing Google Apps Script/Drive backend without additional server-side token validation.
- Network/API errors and missing Firebase configuration are shown in the login screen. No Gmail password is stored by SFW.

AUTHORIZATION / SECURITY LIMITATIONS — IMPORTANT
- This is a UI-based LOCAL gate for a static website; it is not a secure access control boundary. Anyone with access to published HTML/JavaScript can inspect its code. Browser Local Storage files are NOT encrypted.
- The default PIN 862493 appears in the initial website code and is not a secure shared secret.
- A real multiuser private site needs server-side authorization, a private hosting/access policy and backend verification for every sensitive Google Sheets/Drive operation.
- Email sign-in does not currently authorize Google Apps Script records; independent SFG_ACCESS_KEY policy remains unchanged. Do not put secrets in GitHub Public repositories.
- PBKDF2 SHA-256 salted hash (180,000 rounds) is used for local password comparison on secure contexts. Five incorrect attempts trigger a 60-second local cooldown. Such browser-only throttling is not tamper-resistant.
- Password is stored per-browser/per-device. Browser data clearing can remove the PIN setup and local drafts; create backups first.
- HTTPS (or a trusted local development context) is required for Web Crypto.

THEME DESIGN
- Settings → Theme Design. Turn on Enable custom document colors and set colors; Save Theme Design.
- Original 11 Templates are preserved. Turning off custom document colors restores selected template colors.
- Choose quotation/invoice logos separately to preserve correct labels.
- Upload signature (PNG recommended) and optional seal. Use Random Seal Position to change its position among six nearby presets and retain that position in saved documents.
- Image uploads are resized for storage; very large files are rejected. Storage size depends on browser quota and document count.
- Theme Design is separate from editor Dark Mode; the printed A4 document should stay white with controlled colors.

SAVE AUTHORIZATION
- A manual Save on a previously saved, loaded document requests the offline password. Cancel or incorrect PIN prevents overwriting.
- First-time Save on a new record does not ask for re-authorization.
- Auto-save stores work in the automatic draft store; it does not directly overwrite manually saved records.
- This is a client-side safeguard against accidents, NOT server-side write permissions.

VALIDATION
- Browser behavior tests used isolated mocked storage/crypto, because this environment blocks navigation to local HTTP/file origins. The password change, wrong-PIN rejection, re-save confirmation, design assets save/restore, and A4 single-page print were tested under that simulation.
- JavaScript syntax and ZIP CRC integrity were checked. Live HTTPS/Firebase, Google Sheets Sync, iPhone/Android and native EXE builds are not validated here.

BASELINE
- Step 37 is the baseline. All original Template and Delivery Order rendering features remain in place. Only index.html, documents.html and newly introduced sfw-security.js, sfw-theme-design.js, sfw-security-design.css were changed/added.
