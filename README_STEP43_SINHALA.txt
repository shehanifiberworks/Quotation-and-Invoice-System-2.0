SFW Quotation and Invoice System — Step 43
==========================================
Based on Step 42. Complete original Website preserved except the stated fixes.

CHANGES
1. General: Numbers / Customers / Terms / Notes / Cloud sub-tabs restored.
   Each selected tab shows its editable rows vertically.
2. Original quotation/invoice banner No and RD numbers rendered in white.
3. Company seal appears behind/below status seal; each Change Position rotates
   the seal as well as moving it among defined positions inside the footer area.
4. A new sheet begins with Original SFW theme and no active seals.
   A separately stored company seal may be reused from Seals > Use Saved Company Seal.
5. New Quotation/Invoice starts with the first and third standard checkbox lines
   selected, and QR preview enabled. QR generation is now bundled for offline use.
6. Colour/size/bold/italic controls style all entered Item Table values; underline
   is applied to Description only, not to Size/Side/Qty/Price/Total or delivery metadata.
   Header and Subject are unaffected by those text controls.
7. Theme > Colours: name and save a style, load it, rename it and delete it.
   Saved named styles are stored in this browser; New restores Original theme.
8. Clear All removes both active seals and restores Original theme, without deleting
   existing saved documents or the reusable company seal image.

INSTALL
1. Back up your currently saved drafts and the existing GitHub Pages files.
2. Upload ALL contents of this ZIP to the SAME root as your existing index.html,
   preserving the image/ and cloud/ folders.
3. Commit changes; refresh your browser and test with a new, unsaved document.
4. Test old saved documents on a COPY before replacing your current live website.

NOTE
Named styles, uploaded images and offline login data are stored per browser/device.
Google Cloud Sync and actual Windows/Android/iPhone print/save flows were not
live-tested in Step 43. Local access password is not server-side authorization.

QR CODE LICENSING
The offline QR script in image/qrcode-offline.js originates from a permissive
third-party implementation. Refer to THIRD_PARTY_NOTICES.txt for attribution.
